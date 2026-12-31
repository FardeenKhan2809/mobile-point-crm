<?php

namespace Database\Seeders;

use App\Models\ActivityFeed;
use App\Models\Automation;
use App\Models\Customer;
use App\Models\Invoice;
use App\Models\Product;
use App\Models\ProductUnit;
use App\Models\Sale;
use App\Models\StoreSetting;
use App\Models\User;
use App\Models\WhatsappCampaign;
use App\Models\WhatsappMessage;
use App\Models\WhatsappSetting;
use App\Models\WhatsappTemplate;
use Illuminate\Database\Seeder;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public static function presets(): array
    {
        return [
            'admin' => [
                'overview' => ['enabled' => true, 'view' => true, 'edit' => true, 'delete' => true],
                'products' => ['enabled' => true, 'view' => true, 'edit' => true, 'delete' => true],
                'customers' => ['enabled' => true, 'view' => true, 'edit' => true, 'delete' => true],
                'sales' => ['enabled' => true, 'view' => true, 'edit' => true, 'delete' => true],
                'invoices' => ['enabled' => true, 'view' => true, 'edit' => true, 'delete' => true],
                'calendar' => ['enabled' => true, 'view' => true, 'edit' => true, 'delete' => true],
                'automations' => ['enabled' => true, 'view' => true, 'edit' => true, 'delete' => true],
                'reports' => ['enabled' => true, 'view' => true, 'export' => true],
                'users' => ['enabled' => true, 'view' => true, 'manage' => true],
                'settings' => ['enabled' => true, 'view' => true, 'manage' => true],
            ],
            'manager' => [
                'overview' => ['enabled' => true, 'view' => true, 'edit' => true, 'delete' => false],
                'products' => ['enabled' => true, 'view' => true, 'edit' => true, 'delete' => false],
                'customers' => ['enabled' => true, 'view' => true, 'edit' => true, 'delete' => false],
                'sales' => ['enabled' => true, 'view' => true, 'edit' => true, 'delete' => false],
                'invoices' => ['enabled' => true, 'view' => true, 'edit' => true, 'delete' => false],
                'calendar' => ['enabled' => true, 'view' => true, 'edit' => true, 'delete' => false],
                'automations' => ['enabled' => true, 'view' => true, 'edit' => true, 'delete' => false],
                'reports' => ['enabled' => true, 'view' => true, 'export' => true],
                'users' => ['enabled' => false, 'view' => false, 'manage' => false],
                'settings' => ['enabled' => false, 'view' => false, 'manage' => false],
            ],
            'cashier' => [
                'overview' => ['enabled' => true, 'view' => true, 'edit' => false, 'delete' => false],
                'products' => ['enabled' => true, 'view' => true, 'edit' => true, 'delete' => false],
                'customers' => ['enabled' => true, 'view' => true, 'edit' => true, 'delete' => false],
                'sales' => ['enabled' => true, 'view' => true, 'edit' => true, 'delete' => false],
                'invoices' => ['enabled' => true, 'view' => true, 'edit' => true, 'delete' => false],
                'calendar' => ['enabled' => true, 'view' => true, 'edit' => false, 'delete' => false],
                'automations' => ['enabled' => false, 'view' => false, 'edit' => false, 'delete' => false],
                'reports' => ['enabled' => false, 'view' => false, 'export' => false],
                'users' => ['enabled' => false, 'view' => false, 'manage' => false],
                'settings' => ['enabled' => false, 'view' => false, 'manage' => false],
            ],
            'support' => [
                'overview' => ['enabled' => true, 'view' => true, 'edit' => false, 'delete' => false],
                'products' => ['enabled' => true, 'view' => true, 'edit' => false, 'delete' => false],
                'customers' => ['enabled' => true, 'view' => true, 'edit' => true, 'delete' => false],
                'sales' => ['enabled' => true, 'view' => true, 'edit' => false, 'delete' => false],
                'invoices' => ['enabled' => true, 'view' => true, 'edit' => false, 'delete' => false],
                'calendar' => ['enabled' => true, 'view' => true, 'edit' => true, 'delete' => false],
                'automations' => ['enabled' => true, 'view' => true, 'edit' => true, 'delete' => false],
                'reports' => ['enabled' => false, 'view' => false, 'export' => false],
                'users' => ['enabled' => false, 'view' => false, 'manage' => false],
                'settings' => ['enabled' => false, 'view' => false, 'manage' => false],
            ],
        ];
    }

    public function run(): void
    {
        $presets = self::presets();
        $defaultPassword = Hash::make('password123');

        $users = [
            ['code' => 'U1', 'name' => 'Rajesh Amin', 'email' => 'rajesh@mobilepoint.in', 'phone' => '+91 98250 11001', 'preset' => 'admin'],
            ['code' => 'U2', 'name' => 'Hetal Modi', 'email' => 'hetal@mobilepoint.in', 'phone' => '+91 98250 11002', 'preset' => 'manager'],
            ['code' => 'U3', 'name' => 'Suresh Rathod', 'email' => 'suresh@mobilepoint.in', 'phone' => '+91 98250 11003', 'preset' => 'cashier'],
            ['code' => 'U4', 'name' => 'Pooja Vyas', 'email' => 'pooja@mobilepoint.in', 'phone' => '+91 98250 11004', 'preset' => 'support'],
        ];

        foreach ($users as $u) {
            User::updateOrCreate(
                ['email' => $u['email']],
                [
                    'code' => $u['code'],
                    'name' => $u['name'],
                    'phone' => $u['phone'],
                    'password' => $defaultPassword,
                    'status' => 'Active',
                    'preset' => $u['preset'],
                    'permissions' => $presets[$u['preset']],
                    'last_login_at' => now()->subHours(rand(0, 72)),
                ]
            );
        }

        $customers = [
            ['id' => 'C101', 'name' => 'Amit Sharma', 'phone' => '+91 98250 12345', 'alt_phone' => '+91 98250 54321', 'address' => 'B-402, Samruddhi Residency, Opp. Reliance Mall', 'landmark' => 'Opp. Reliance Mall', 'locality' => 'Alkapuri', 'pincode' => '390007', 'active' => true],
            ['id' => 'C102', 'name' => 'Priya Patel', 'phone' => '+91 98250 23456', 'alt_phone' => '+91 98250 65432', 'address' => 'Plot 18, Shanti Niketan Society, Near Water Tank', 'landmark' => 'Near Water Tank', 'locality' => 'Manjalpur', 'pincode' => '390011', 'active' => true],
            ['id' => 'C103', 'name' => 'Sunil Mehta', 'phone' => '+91 98250 34567', 'alt_phone' => '+91 98250 76543', 'address' => 'C-104, Gokul Heights, Behind Inox Cinema', 'landmark' => 'Behind Inox Cinema', 'locality' => 'Gorwa', 'pincode' => '390016', 'active' => true],
            ['id' => 'C104', 'name' => 'Anjali Desai', 'phone' => '+91 98250 45678', 'alt_phone' => '', 'address' => 'Row House 5, Green Meadows, Near Kalali Bridge', 'landmark' => 'Near Kalali Bridge', 'locality' => 'Kalali', 'pincode' => '390012', 'active' => true],
            ['id' => 'C105', 'name' => 'Vikram Joshi', 'phone' => '+91 98250 56789', 'alt_phone' => '+91 98250 98765', 'address' => 'A-21, Suryoday Bungalows, Beside Navrachana School', 'landmark' => 'Beside Navrachana School', 'locality' => 'Sama', 'pincode' => '390008', 'active' => true],
            ['id' => 'C106', 'name' => 'Bhavna Shah', 'phone' => '+91 98250 67890', 'alt_phone' => '', 'address' => 'Shop 8, Crystal Plaza, Opp. Circuit House', 'landmark' => 'Opp. Circuit House', 'locality' => 'Sayajigunj', 'pincode' => '390005', 'active' => true],
        ];
        foreach ($customers as $c) {
            Customer::updateOrCreate(['id' => $c['id']], $c);
        }

        $products = [
            ['id' => 'P1001', 'brand' => 'Daikin', 'model' => 'FTKF35TV16U', 'name' => 'Daikin FTKF35 1.0T Inverter', 'capacity' => '1.0 Ton', 'star' => '3 Star', 'inv_type' => 'Inverter', 'condenser' => '100% Copper', 'gas' => 'R32', 'warranty' => '1 Year Comprehensive + 10 Years Compressor', 'units' => [['DK-71001', 'Sold'], ['DK-71002', 'In stock'], ['DK-71003', 'In stock']]],
            ['id' => 'P1002', 'brand' => 'LG', 'model' => 'PS-Q19YNZE', 'name' => 'LG PS-Q19 1.5T Dual Inverter', 'capacity' => '1.5 Ton', 'star' => '5 Star', 'inv_type' => 'Dual Inverter', 'condenser' => '100% Copper Ocean Black', 'gas' => 'R32', 'warranty' => '1 Year Comprehensive + 10 Years Compressor', 'units' => [['LG-72001', 'Sold'], ['LG-72002', 'In stock']]],
            ['id' => 'P1003', 'brand' => 'Voltas', 'model' => '185V Vectra Elegant', 'name' => 'Voltas 185V Vectra 1.5T', 'capacity' => '1.5 Ton', 'star' => '5 Star', 'inv_type' => 'Inverter', 'condenser' => '100% Copper', 'gas' => 'R32', 'warranty' => '1 Year Comprehensive + 10 Years Compressor', 'units' => [['VO-73001', 'Sold'], ['VO-73002', 'In stock']]],
            ['id' => 'P1004', 'brand' => 'Hitachi', 'model' => 'RSOG518HDEA', 'name' => 'Hitachi Kashikoi 1.5T 5-Star', 'capacity' => '1.5 Ton', 'star' => '5 Star', 'inv_type' => 'Inverter', 'condenser' => '100% Copper', 'gas' => 'R32', 'warranty' => '1 Year Comprehensive + 10 Years Compressor', 'units' => [['HI-74001', 'Sold'], ['HI-74002', 'In stock']]],
            ['id' => 'P1005', 'brand' => 'Blue Star', 'model' => 'IC318RBTU', 'name' => 'Blue Star IC318 1.5T Inverter', 'capacity' => '1.5 Ton', 'star' => '3 Star', 'inv_type' => 'Inverter', 'condenser' => '100% Copper', 'gas' => 'R32', 'warranty' => '1 Year Comprehensive + 10 Years Compressor', 'units' => [['BS-75001', 'Sold'], ['BS-75002', 'In stock']]],
            ['id' => 'P1006', 'brand' => 'Lloyd', 'model' => 'GLS18I5FWRBP', 'name' => 'Lloyd 1.5T Heavy Duty Inverter', 'capacity' => '1.5 Ton', 'star' => '5 Star', 'inv_type' => 'Inverter', 'condenser' => '100% Copper', 'gas' => 'R32', 'warranty' => '1 Year Comprehensive + 10 Years Compressor', 'units' => [['LL-76001', 'In stock'], ['LL-76002', 'In stock']]],
        ];
        foreach ($products as $p) {
            $units = $p['units'];
            unset($p['units']);
            Product::updateOrCreate(['id' => $p['id']], $p);
            foreach ($units as [$sn, $st]) {
                ProductUnit::updateOrCreate(
                    ['serial_number' => $sn],
                    ['product_id' => $p['id'], 'status' => $st]
                );
            }
        }

        $today = Carbon::today();
        $sales = [
            ['id' => 'SALE-2026-001', 'invoice_id' => 'INV-5001', 'customer_id' => 'C101', 'cust_name' => 'Amit Sharma', 'cust_phone' => '+91 98250 12345', 'cust_alt_phone' => '+91 98250 54321', 'cust_address' => 'B-402, Samruddhi Residency, Opp. Reliance Mall', 'cust_landmark' => 'Opp. Reliance Mall', 'cust_locality' => 'Alkapuri', 'cust_pincode' => '390007', 'product_id' => 'P1001', 'brand' => 'Daikin', 'model' => 'FTKF35TV16U', 'serial_number' => 'DK-71001', 'days' => -110, 'install_days' => -109, 'shop_name' => 'Mobile Point AC Care - Alkapuri Branch', 'notes' => 'Customer requested installation on top floor terrace balcony.'],
            ['id' => 'SALE-2026-002', 'invoice_id' => 'INV-5002', 'customer_id' => 'C102', 'cust_name' => 'Priya Patel', 'cust_phone' => '+91 98250 23456', 'cust_alt_phone' => '+91 98250 65432', 'cust_address' => 'Plot 18, Shanti Niketan Society, Near Water Tank', 'cust_landmark' => 'Near Water Tank', 'cust_locality' => 'Manjalpur', 'cust_pincode' => '390011', 'product_id' => 'P1002', 'brand' => 'LG', 'model' => 'PS-Q19YNZE', 'serial_number' => 'LG-72001', 'days' => -85, 'install_days' => -84, 'shop_name' => 'Mobile Point AC Care - Manjalpur Branch', 'notes' => 'Extra copper piping arranged through LG authorized team.'],
            ['id' => 'SALE-2026-003', 'invoice_id' => 'INV-5003', 'customer_id' => 'C103', 'cust_name' => 'Sunil Mehta', 'cust_phone' => '+91 98250 34567', 'cust_alt_phone' => '+91 98250 76543', 'cust_address' => 'C-104, Gokul Heights, Behind Inox Cinema', 'cust_landmark' => 'Behind Inox Cinema', 'cust_locality' => 'Gorwa', 'cust_pincode' => '390016', 'product_id' => 'P1003', 'brand' => 'Voltas', 'model' => '185V Vectra Elegant', 'serial_number' => 'VO-73001', 'days' => -35, 'install_days' => -34, 'shop_name' => 'Mobile Point AC Care - Alkapuri Branch', 'notes' => 'Standard installation completed by Voltas service branch.'],
            ['id' => 'SALE-2026-004', 'invoice_id' => 'INV-5004', 'customer_id' => 'C104', 'cust_name' => 'Anjali Desai', 'cust_phone' => '+91 98250 45678', 'cust_alt_phone' => '', 'cust_address' => 'Row House 5, Green Meadows, Near Kalali Bridge', 'cust_landmark' => 'Near Kalali Bridge', 'cust_locality' => 'Kalali', 'cust_pincode' => '390012', 'product_id' => 'P1004', 'brand' => 'Hitachi', 'model' => 'RSOG518HDEA', 'serial_number' => 'HI-74001', 'days' => -10, 'install_days' => -9, 'shop_name' => 'Mobile Point AC Care - Alkapuri Branch', 'notes' => 'Warranty card and unit serial plate scanned.'],
            ['id' => 'SALE-2026-005', 'invoice_id' => 'INV-5005', 'customer_id' => 'C105', 'cust_name' => 'Vikram Joshi', 'cust_phone' => '+91 98250 56789', 'cust_alt_phone' => '+91 98250 98765', 'cust_address' => 'A-21, Suryoday Bungalows, Beside Navrachana School', 'cust_landmark' => 'Beside Navrachana School', 'cust_locality' => 'Sama', 'cust_pincode' => '390008', 'product_id' => 'P1005', 'brand' => 'Blue Star', 'model' => 'IC318RBTU', 'serial_number' => 'BS-75001', 'days' => -2, 'install_days' => 1, 'shop_name' => 'Mobile Point AC Care - Sayajigunj Branch', 'notes' => 'Installation pending for tomorrow afternoon.'],
        ];

        foreach ($sales as $s) {
            $saleDate = $today->copy()->addDays($s['days']);
            $installDate = $today->copy()->addDays($s['install_days']);
            $srv1 = $saleDate->copy()->addDays(120);
            $srv2 = $saleDate->copy()->addDays(330);

            Sale::updateOrCreate(
                ['id' => $s['id']],
                [
                    'invoice_id' => $s['invoice_id'],
                    'customer_id' => $s['customer_id'],
                    'cust_name' => $s['cust_name'],
                    'cust_phone' => $s['cust_phone'],
                    'cust_alt_phone' => $s['cust_alt_phone'],
                    'cust_address' => $s['cust_address'],
                    'cust_landmark' => $s['cust_landmark'],
                    'cust_locality' => $s['cust_locality'],
                    'cust_pincode' => $s['cust_pincode'],
                    'product_id' => $s['product_id'],
                    'brand' => $s['brand'],
                    'model' => $s['model'],
                    'serial_number' => $s['serial_number'],
                    'sale_date' => $saleDate->toDateString(),
                    'shop_name' => $s['shop_name'],
                    'install_date' => $installDate->toDateString(),
                    'srv1_date' => $srv1->toDateString(),
                    'srv1_status' => 'Upcoming',
                    'srv2_date' => $srv2->toDateString(),
                    'srv2_status' => 'Upcoming',
                    'notes' => $s['notes'],
                ]
            );

            Invoice::updateOrCreate(
                ['id' => $s['invoice_id']],
                [
                    'sale_id' => $s['id'],
                    'customer_id' => $s['customer_id'],
                    'invoice_date' => $saleDate->toDateString(),
                    'shop_name' => $s['shop_name'],
                    'brand' => $s['brand'],
                    'model' => $s['model'],
                    'serial_number' => $s['serial_number'],
                    'payment_method' => 'UPI',
                    'srv1_date' => $srv1->toDateString(),
                    'srv2_date' => $srv2->toDateString(),
                ]
            );
        }

        $automations = [
            ['id' => 'W1', 'name' => 'New Customer Welcome Message', 'trigger_event' => 'New customer registered', 'channel' => 'WhatsApp', 'lead_days' => 0, 'enabled' => true, 'sent_count' => 38, 'body' => 'Hello {{name}}, welcome to {{store}}! Thank you for registering with us. We are your trusted third-party AC sales & authorized service support partner. Helpline: {{phone}}.'],
            ['id' => 'W2', 'name' => 'AC Purchase Greeting & Warranty Confirmation', 'trigger_event' => 'Purchased AC recorded', 'channel' => 'WhatsApp', 'lead_days' => 0, 'enabled' => true, 'sent_count' => 52, 'body' => 'Dear {{name}}, congratulations on purchasing your {{brand}} AC (Model: {{model}}, S/N: {{sn}}) from {{shop}}! Your AC includes 2 complimentary services in the 1st year.'],
            ['id' => 'W3', 'name' => '1st AC Service Reminder (3 to 5 Months)', 'trigger_event' => '1st service due in 14 days', 'channel' => 'WhatsApp', 'lead_days' => 14, 'enabled' => true, 'sent_count' => 41, 'body' => 'Hi {{name}}, gentle reminder from {{store}}: your 1st complimentary AC service for {{brand}} AC (S/N: {{sn}}) is due on {{date}}.'],
            ['id' => 'W4', 'name' => '2nd AC Service Reminder (Before 11 Months)', 'trigger_event' => '2nd service due in 14 days', 'channel' => 'WhatsApp', 'lead_days' => 14, 'enabled' => true, 'sent_count' => 29, 'body' => 'Dear {{name}}, your 2nd complimentary AC service for {{brand}} AC (S/N: {{sn}}) is due on {{date}}, before your 1-year warranty cycle completes.'],
            ['id' => 'W5', 'name' => 'Seasonal Promotional Offers Broadcast', 'trigger_event' => 'Promotional campaign broadcast', 'channel' => 'WhatsApp', 'lead_days' => 0, 'enabled' => true, 'sent_count' => 220, 'body' => 'Special Season Offer from {{store}}! Upgrade to 5-Star Inverter ACs with exchange bonus & free standard installation.'],
        ];
        foreach ($automations as $a) {
            Automation::updateOrCreate(['id' => $a['id']], $a);
        }

        $templates = [
            ['id' => 'tpl_welcome', 'name' => 'ac_welcome_greeting', 'category' => 'MARKETING', 'status' => 'APPROVED', 'language' => 'en_US', 'header' => 'Welcome to Mobile Point AC Care', 'body' => "Hello {{customer_name}},\n\nWelcome to {{store_name}}! We are delighted to register you as our valued customer.\n\nCustomer Care: {{shop_phone}}\nLocation: {{store_address}}", 'footer' => 'Mobile Point AC Care • Authorized Sales & Support', 'buttons' => [['type' => 'PHONE_NUMBER', 'text' => 'Call Helpline', 'val' => '+91 98250 00000']]],
            ['id' => 'tpl_purchase', 'name' => 'ac_purchase_warranty', 'category' => 'UTILITY', 'status' => 'APPROVED', 'language' => 'en_US', 'header' => 'AC Purchase & Warranty Confirmation', 'body' => "Dear {{customer_name}},\n\nCongratulations on your purchase of *{{brand}} {{model}}* (S/N: {{serial_number}}) from {{store_name}}!\n\nPurchase Date: {{purchase_date}}\nInstallation Date: {{install_date}}", 'footer' => 'Mobile Point AC Care • Official Warranty Record', 'buttons' => [['type' => 'QUICK_REPLY', 'text' => 'View E-Invoice']]],
            ['id' => 'tpl_srv1', 'name' => 'ac_service_reminder_1', 'category' => 'UTILITY', 'status' => 'APPROVED', 'language' => 'en_US', 'header' => '1st Free AC Service Reminder', 'body' => "Hi {{customer_name}},\n\nGentle reminder from {{store_name}}: Your *1st Free AC Service* for your {{brand}} AC (S/N: {{serial_number}}) is scheduled around *{{due_date}}*.", 'footer' => 'Complimentary Service • OEM Certified', 'buttons' => [['type' => 'QUICK_REPLY', 'text' => 'Confirm Service Slot']]],
            ['id' => 'tpl_srv2', 'name' => 'ac_service_reminder_2', 'category' => 'UTILITY', 'status' => 'APPROVED', 'language' => 'en_US', 'header' => '2nd Free AC Service (Warranty Due)', 'body' => "Dear {{customer_name}},\n\nUrgent notification from {{store_name}}: Your *2nd Complimentary AC Service* for {{brand}} AC (S/N: {{serial_number}}) is due on *{{due_date}}*.", 'footer' => 'Expires before 11 months • Free under warranty', 'buttons' => [['type' => 'QUICK_REPLY', 'text' => 'Book Free Service']]],
            ['id' => 'tpl_summer', 'name' => 'summer_cooling_offer', 'category' => 'MARKETING', 'status' => 'APPROVED', 'language' => 'en_US', 'header' => 'Summer AC Mega Exchange Blitz', 'body' => 'Beat the heat with {{store_name}}! Upgrade your existing AC with up to *₹8,000 Exchange Bonus* on 5-Star Inverter Split ACs.', 'footer' => 'Limited Period Festive Offer • T&C Apply', 'buttons' => [['type' => 'QUICK_REPLY', 'text' => 'Claim Voucher']]],
            ['id' => 'tpl_monsoon', 'name' => 'monsoon_ac_care_tips', 'category' => 'MARKETING', 'status' => 'PENDING', 'language' => 'en_US', 'header' => 'Monsoon AC Maintenance Guide', 'body' => 'Hello {{customer_name}}, high humidity in monsoon affects AC cooling coils. Keep filters clean and run Dry Mode during rains.', 'footer' => 'Seasonal Health Tips • Mobile Point', 'buttons' => [['type' => 'QUICK_REPLY', 'text' => 'Book Coil Wash']]],
        ];
        foreach ($templates as $t) {
            WhatsappTemplate::updateOrCreate(['id' => $t['id']], $t);
        }

        $campaigns = [
            ['id' => 'CAMP-101', 'name' => 'Pre-Summer Free AC Service Reminder', 'template_id' => 'tpl_srv1', 'template_name' => 'ac_service_reminder_1', 'audience' => '1st Service Due (<30 Days)', 'sent_count' => 48, 'delivered_count' => 47, 'read_count' => 45, 'reply_count' => 31, 'created_label' => '2026-10-24 10:30 AM', 'status' => 'Completed'],
            ['id' => 'CAMP-102', 'name' => 'Diwali AC Exchange & Inverter Fest', 'template_id' => 'tpl_summer', 'template_name' => 'summer_cooling_offer', 'audience' => 'All Customers (Vadodara)', 'sent_count' => 185, 'delivered_count' => 178, 'read_count' => 164, 'reply_count' => 42, 'created_label' => '2026-10-20 11:15 AM', 'status' => 'Completed'],
            ['id' => 'CAMP-103', 'name' => 'Warranty Expiry 2nd Service Alert', 'template_id' => 'tpl_srv2', 'template_name' => 'ac_service_reminder_2', 'audience' => '2nd Service Due (<30 Days)', 'sent_count' => 26, 'delivered_count' => 26, 'read_count' => 24, 'reply_count' => 19, 'created_label' => '2026-10-27 02:45 PM', 'status' => 'Completed'],
        ];
        foreach ($campaigns as $camp) {
            WhatsappCampaign::updateOrCreate(['id' => $camp['id']], $camp);
        }

        $msgs = [
            ['id' => 'M701', 'customer_id' => 'C101', 'sale_id' => 'SALE-2026-001', 'template_name' => 'AC Purchase Greeting & Warranty Confirmation', 'recipient_phone' => '+91 98250 12345', 'sent_date' => $today->copy()->addDays(-110)->toDateString(), 'body' => 'Dear Amit Sharma, congratulations on purchasing your Daikin AC from Mobile Point AC Care!'],
            ['id' => 'M702', 'customer_id' => 'C102', 'sale_id' => 'SALE-2026-002', 'template_name' => 'AC Purchase Greeting & Warranty Confirmation', 'recipient_phone' => '+91 98250 23456', 'sent_date' => $today->copy()->addDays(-85)->toDateString(), 'body' => 'Dear Priya Patel, congratulations on purchasing your LG AC from Mobile Point AC Care!'],
            ['id' => 'M703', 'customer_id' => 'C101', 'sale_id' => 'SALE-2026-001', 'template_name' => '1st AC Service Reminder (3 to 5 Months)', 'recipient_phone' => '+91 98250 12345', 'sent_date' => $today->copy()->addDays(-3)->toDateString(), 'body' => 'Hi Amit Sharma, reminder from Mobile Point AC Care: 1st complimentary service for Daikin AC is due soon.'],
            ['id' => 'M704', 'customer_id' => 'C105', 'sale_id' => 'SALE-2026-005', 'template_name' => 'New Customer Welcome Message', 'recipient_phone' => '+91 98250 56789', 'sent_date' => $today->copy()->addDays(-2)->toDateString(), 'body' => 'Hello Vikram Joshi, welcome to Mobile Point AC Care!'],
        ];
        foreach ($msgs as $m) {
            WhatsappMessage::updateOrCreate(['id' => $m['id']], array_merge(['channel' => 'WhatsApp', 'status' => 'Delivered', 'mode' => 'mock'], $m));
        }

        $feed = [
            ['id' => 'EV1', 'title' => 'Sale recorded: Blue Star IC318 for Vikram Joshi', 'time_label' => 'Just now', 'category' => 'sales', 'target_path' => 'sales/SALE-2026-005'],
            ['id' => 'EV2', 'title' => 'WhatsApp Welcome sent to Vikram Joshi', 'time_label' => '2 hours ago', 'category' => 'messages', 'target_path' => 'automations'],
            ['id' => 'EV3', 'title' => '1st Service reminder scheduled for Amit Sharma', 'time_label' => 'Yesterday', 'category' => 'calendar', 'target_path' => 'calendar'],
            ['id' => 'EV4', 'title' => 'Sale recorded: Hitachi Kashikoi for Anjali Desai', 'time_label' => '8 days ago', 'category' => 'sales', 'target_path' => 'sales/SALE-2026-004'],
            ['id' => 'EV5', 'title' => 'LG AC installed for Priya Patel', 'time_label' => '12 days ago', 'category' => 'sales', 'target_path' => 'sales/SALE-2026-002'],
        ];
        foreach ($feed as $ev) {
            ActivityFeed::updateOrCreate(['id' => $ev['id']], $ev);
        }

        StoreSetting::firstOrCreate(['id' => 1], [
            'theme' => 'light',
            'store_name' => 'Mobile Point AC Care',
            'branches' => 'Alkapuri (Main Branch), Manjalpur Branch, Sayajigunj Branch',
            'address' => 'Shop 12-14, Alkapuri Arcade, RC Dutt Road, Alkapuri, Vadodara, Gujarat 390007',
            'phone' => '+91 98250 00000',
            'email' => 'care@mobilepoint.in',
            'gstin' => '24ABCDE1234F1Z5',
            'srv1_days' => 120,
            'srv2_days' => 330,
            'lead_days' => 14,
        ]);

        WhatsappSetting::firstOrCreate(['id' => 1], [
            'connected' => true,
            'mode' => config('services.whatsapp.mode', 'mock'),
            'endpoint' => config('services.whatsapp.endpoint', 'https://graph.facebook.com/v19.0'),
            'waba_id' => config('services.whatsapp.waba_id', 'WABA-919825012345'),
            'phone_number_id' => config('services.whatsapp.phone_number_id'),
            'phone' => '+91 98250 12345',
            'display_name' => 'Mobile Point AC Care',
            'category' => 'Air Conditioner Sales & Services',
            'locality' => 'Alkapuri, Vadodara',
            'verified' => true,
            'quality_rating' => 'HIGH',
            'daily_limit' => '10,000 / day (Tier 2)',
            'status' => 'Active',
            'last_sync_at' => now(),
        ]);
    }
}
