<?php

namespace App\Console\Commands;

use App\Models\Automation;
use App\Models\Sale;
use App\Models\StoreSetting;
use App\Services\WhatsAppService;
use Illuminate\Console\Command;
use Illuminate\Support\Carbon;

class SendServiceReminders extends Command
{
    protected $signature = 'services:send-reminders {--dry-run : Preview messages without sending}';

    protected $description = 'Send due 1st/2nd AC service reminders and post-service feedback/rating check-ins via WhatsApp';

    public function handle(WhatsAppService $wa): int
    {
        $dryRun = (bool) $this->option('dry-run');
        $store = StoreSetting::first();
        $storeName = $store?->store_name ?? 'Mobile Point AC Care';
        $leadDays = (int) ($store?->lead_days ?? 14);
        $today = Carbon::today();
        $targetDate = $today->copy()->addDays($leadDays)->toDateString();

        $remindersSent = 0;
        $feedbackSent = 0;

        foreach ([1, 2] as $num) {
            $autoId = $num === 1 ? 'W3' : 'W4';
            $auto = Automation::where('id', $autoId)->where('enabled', true)->first();
            $dateCol = "srv{$num}_date";
            $remCol = "srv{$num}_reminded_at";
            $fbCol = "srv{$num}_feedback_sent_at";
            $confCol = "srv{$num}_confirmed";
            $ordinal = $num === 1 ? '1st' : '2nd';

            if ($auto) {
                $dueSales = Sale::whereNotNull($dateCol)
                    ->whereDate($dateCol, '<=', $targetDate)
                    ->whereDate($dateCol, '>=', $today->toDateString())
                    ->whereNull($remCol)
                    ->whereNotNull('cust_phone')
                    ->get();

                foreach ($dueSales as $sale) {
                    $body = str_replace(
                        ['{{name}}', '{{store}}', '{{brand}}', '{{model}}', '{{sn}}', '{{date}}', '{{phone}}'],
                        [$sale->cust_name, $storeName, $sale->brand, $sale->model, $sale->serial_number, optional($sale->{$dateCol})->format('Y-m-d') ?? '', $store?->phone ?? ''],
                        $auto->body
                    );
                    if (!$dryRun) {
                        $wa->sendTextMessage($sale->cust_phone, $body, $sale->customer_id, $sale->id, $auto->name);
                        $sale->update([$remCol => now()]);
                        $auto->increment('sent_count');
                    }
                    $remindersSent++;
                }
            }

            $pastSales = Sale::whereNotNull($dateCol)
                ->whereDate($dateCol, '<=', $today->copy()->subDays(3)->toDateString())
                ->whereNull($fbCol)
                ->whereNull($confCol)
                ->whereNotNull('cust_phone')
                ->get();

            foreach ($pastSales as $sale) {
                $body = "Hi {$sale->cust_name}, checking in from {$storeName}! Has your {$ordinal} complimentary service for your {$sale->brand} {$sale->model} (S/N: {$sale->serial_number}) been completed?\n\nPlease reply YES or NO, and rate your AC experience from 1 to 5 (e.g. \"YES 5\").";
                if (!$dryRun) {
                    $wa->sendTextMessage($sale->cust_phone, $body, $sale->customer_id, $sale->id, "Service #{$num} Feedback Check-in");
                    $sale->update([$fbCol => now()]);
                }
                $feedbackSent++;
            }
        }

        $prefix = $dryRun ? '[DRY RUN] ' : '';
        $this->info("{$prefix}Service reminders queued/sent: {$remindersSent} | Feedback check-ins queued/sent: {$feedbackSent}");
        return self::SUCCESS;
    }
}
