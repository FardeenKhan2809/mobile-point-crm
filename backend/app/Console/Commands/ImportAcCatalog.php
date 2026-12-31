<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

class ImportAcCatalog extends Command
{
    protected $signature = 'ac-catalog:import {--path= : Path to ac-models-india.json}';

    protected $description = 'Import BEE-certified Indian AC models from JSON into ac_catalog_models table';

    public function handle(): int
    {
        $path = $this->option('path') ?: realpath(base_path('../frontend/data/ac-models-india.json'));
        if (!$path || !is_file($path)) {
            $this->error('ac-models-india.json not found.');
            return self::FAILURE;
        }

        $this->info("Reading {$path}...");
        $data = json_decode(file_get_contents($path), true);
        if (!is_array($data) || empty($data['brands'])) {
            $this->error('Invalid JSON structure: missing brands array.');
            return self::FAILURE;
        }

        $now = now()->toDateTimeString();
        $rows = [];
        $total = 0;

        foreach ($data['brands'] as $brandEntry) {
            $brand = trim((string) ($brandEntry['brand'] ?? ''));
            if ($brand === '' || empty($brandEntry['models'])) {
                continue;
            }
            foreach ($brandEntry['models'] as $m) {
                $model = trim((string) ($m['model'] ?? ''));
                if ($model === '') {
                    continue;
                }
                $rows[] = [
                    'brand' => mb_substr($brand, 0, 100),
                    'model' => mb_substr($model, 0, 160),
                    'capacity' => isset($m['capacity']) ? mb_substr((string) $m['capacity'], 0, 40) : null,
                    'capacity_ton' => is_numeric($m['capacityTon'] ?? null) ? (float) $m['capacityTon'] : null,
                    'star' => isset($m['star']) ? mb_substr((string) $m['star'], 0, 30) : null,
                    'inv_type' => isset($m['invType']) ? mb_substr((string) $m['invType'], 0, 40) : null,
                    'iseer' => is_numeric($m['iseer'] ?? null) ? (float) $m['iseer'] : null,
                    'annual_kwh' => is_numeric($m['annualKwh'] ?? null) ? (float) $m['annualKwh'] : null,
                    'approval_date' => isset($m['approvalDate']) ? mb_substr((string) $m['approvalDate'], 0, 30) : null,
                    'valid_till' => isset($m['validTill']) ? mb_substr((string) $m['validTill'], 0, 30) : null,
                    'family' => $m['family'] ?? null,
                    'created_at' => $now,
                    'updated_at' => $now,
                ];

                if (count($rows) >= 500) {
                    $this->flushChunk($rows);
                    $total += count($rows);
                    $rows = [];
                }
            }
        }

        if (!empty($rows)) {
            $this->flushChunk($rows);
            $total += count($rows);
        }

        Cache::forget('ac_catalog_brands');
        $this->info("Imported {$total} AC catalog models successfully.");
        return self::SUCCESS;
    }

    private function flushChunk(array $rows): void
    {
        DB::table('ac_catalog_models')->upsert(
            $rows,
            ['brand', 'model'],
            ['capacity', 'capacity_ton', 'star', 'inv_type', 'iseer', 'annual_kwh', 'approval_date', 'valid_till', 'family', 'updated_at']
        );
    }
}
