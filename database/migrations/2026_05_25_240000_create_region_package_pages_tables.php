<?php

use App\Models\CoverageCard;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('region_package_pages', function (Blueprint $table) {
            $table->id();
            $table->foreignId('coverage_card_id')->nullable()->constrained('coverage_cards')->nullOnDelete();
            $table->string('region_slug', 80)->unique();
            $table->string('label')->nullable();
            $table->string('title')->nullable();
            $table->string('currency_symbol', 10)->default('€');
            $table->timestamps();
        });

        Schema::create('region_package_tabs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('region_package_page_id')->constrained('region_package_pages')->cascadeOnDelete();
            $table->string('tab_key', 40);
            $table->string('label');
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
            $table->unique(['region_package_page_id', 'tab_key']);
        });

        Schema::create('region_package_products', function (Blueprint $table) {
            $table->id();
            $table->foreignId('region_package_tab_id')->constrained('region_package_tabs')->cascadeOnDelete();
            $table->unsignedInteger('sort_order')->default(0);
            $table->string('title');
            $table->text('description')->nullable();
            $table->string('image_path', 500)->nullable();
            $table->string('referral_banner')->nullable();
            $table->string('feature_1')->nullable();
            $table->string('feature_2')->nullable();
            $table->string('price_display', 50)->nullable();
            $table->boolean('in_stock')->default(false);
            $table->boolean('is_featured')->default(false);
            $table->string('buy_url', 500)->nullable();
            $table->timestamps();
        });

        Schema::create('region_package_trial_settings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('region_package_page_id')->unique()->constrained('region_package_pages')->cascadeOnDelete();
            $table->string('label')->nullable();
            $table->string('title')->nullable();
            $table->text('subtitle')->nullable();
            $table->string('price_prefix')->nullable();
            $table->string('price_suffix')->nullable();
            $table->string('price_note')->nullable();
            $table->string('primary_cta_text')->nullable();
            $table->string('primary_cta_url', 500)->nullable();
            $table->string('secondary_cta_text')->nullable();
            $table->string('secondary_cta_url', 500)->nullable();
            $table->string('background_image', 500)->nullable();
            $table->string('shape_image', 500)->nullable();
            $table->timestamps();
        });

        Schema::create('region_package_faq_settings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('region_package_page_id')->unique()->constrained('region_package_pages')->cascadeOnDelete();
            $table->string('label')->nullable();
            $table->string('title')->nullable();
            $table->string('image_path', 500)->nullable();
            $table->timestamps();
        });

        Schema::create('region_package_faq_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('region_package_faq_setting_id')->constrained('region_package_faq_settings')->cascadeOnDelete();
            $table->unsignedInteger('sort_order')->default(0);
            $table->text('question')->nullable();
            $table->text('answer')->nullable();
            $table->timestamps();
        });

        $this->seedDefaultPages();
    }

    public function down(): void
    {
        Schema::dropIfExists('region_package_faq_items');
        Schema::dropIfExists('region_package_faq_settings');
        Schema::dropIfExists('region_package_trial_settings');
        Schema::dropIfExists('region_package_products');
        Schema::dropIfExists('region_package_tabs');
        Schema::dropIfExists('region_package_pages');
    }

    private function seedDefaultPages(): void
    {
        $regions = [
            [
                'slug' => 'europe',
                'title' => 'Europe',
                'match' => 'Europe',
                'package_title' => 'Our Affordable EU Package',
                'currency' => '€',
                'price_prefix' => '€',
            ],
            [
                'slug' => 'united-kingdom',
                'title' => 'United Kingdom',
                'match' => 'United Kingdom',
                'package_title' => 'Our Affordable UK Package',
                'currency' => '£',
                'price_prefix' => '£',
            ],
            [
                'slug' => 'australia',
                'title' => 'Australia',
                'match' => 'Australia',
                'package_title' => 'Our Affordable AU Package',
                'currency' => 'A$',
                'price_prefix' => 'A$',
            ],
            [
                'slug' => 'switzerland',
                'title' => 'Switzerland',
                'match' => 'Switzerland',
                'package_title' => 'Our Affordable CH Package',
                'currency' => 'CHF',
                'price_prefix' => 'CHF ',
            ],
            [
                'slug' => 'other-countries',
                'title' => 'Other Countries',
                'match' => 'Other Countries',
                'package_title' => 'Our Affordable Package',
                'currency' => '€',
                'price_prefix' => '€',
            ],
        ];

        foreach ($regions as $region) {
            if (DB::table('region_package_pages')->where('region_slug', $region['slug'])->exists()) {
                continue;
            }

            $coverageCardId = CoverageCard::query()
                ->where('title', $region['match'])
                ->value('id');

            $pageId = DB::table('region_package_pages')->insertGetId([
                'coverage_card_id' => $coverageCardId,
                'region_slug' => $region['slug'],
                'label' => 'PACKAGE DETAILS',
                'title' => $region['package_title'],
                'currency_symbol' => $region['currency'],
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            $tabs = [
                ['tab_key' => 'vbox', 'label' => 'V box', 'sort_order' => 0],
                ['tab_key' => 'fire_stick', 'label' => 'Fire Stick', 'sort_order' => 1],
                ['tab_key' => 'subscription', 'label' => 'Subscription', 'sort_order' => 2],
            ];

            $vboxTabId = null;
            foreach ($tabs as $tab) {
                $tabId = DB::table('region_package_tabs')->insertGetId([
                    'region_package_page_id' => $pageId,
                    'tab_key' => $tab['tab_key'],
                    'label' => $tab['label'],
                    'sort_order' => $tab['sort_order'],
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
                if ($tab['tab_key'] === 'vbox') {
                    $vboxTabId = $tabId;
                }
            }

            if ($vboxTabId) {
                $prefix = $region['price_prefix'];
                $products = [
                    [
                        'title' => 'Vbox + 15 Month',
                        'price_display' => $region['slug'] === 'united-kingdom' ? '£120' : $prefix.'139',
                        'image_path' => '/images/chvbox_1779536116.png',
                        'is_featured' => false,
                        'sort_order' => 0,
                    ],
                    [
                        'title' => 'Vbox + 12 Month',
                        'price_display' => $region['slug'] === 'united-kingdom' ? '£99' : $prefix.'119',
                        'image_path' => '/images/chvbox_1779535864.png',
                        'is_featured' => true,
                        'sort_order' => 1,
                    ],
                    [
                        'title' => 'Remote Controller',
                        'price_display' => $region['slug'] === 'united-kingdom' ? '£10' : $prefix.'15',
                        'image_path' => '/images/remote_1779700414.png',
                        'is_featured' => false,
                        'sort_order' => 2,
                    ],
                ];

                foreach ($products as $product) {
                    DB::table('region_package_products')->insert([
                        'region_package_tab_id' => $vboxTabId,
                        'sort_order' => $product['sort_order'],
                        'title' => $product['title'],
                        'description' => 'Fast Activation. Anti Freeze Stable Technology. 99.99% Up-time Servers',
                        'image_path' => $product['image_path'],
                        'referral_banner' => 'Referral 2 Months Free',
                        'feature_1' => 'FHD & SD Channels',
                        'feature_2' => '4K/HD Quality Movies',
                        'price_display' => $product['price_display'],
                        'in_stock' => false,
                        'is_featured' => $product['is_featured'],
                        'buy_url' => '/contact',
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);
                }
            }

            DB::table('region_package_trial_settings')->insert([
                'region_package_page_id' => $pageId,
                'label' => 'TRIAL',
                'title' => "Start now. Don't hesitate to test our service",
                'subtitle' => 'Test account. Get full access to all channels and VOD',
                'price_prefix' => $region['currency'] === '£' ? '£ free' : 'free',
                'price_suffix' => '/ 1 Day',
                'price_note' => '1 Day Test Satisfied',
                'primary_cta_text' => 'Test Now Our Service',
                'primary_cta_url' => '/contact',
                'secondary_cta_text' => 'Call: +442037690498 For Any Enquiry',
                'secondary_cta_url' => 'tel:+442037690498',
                'background_image' => '/images/person_1779701690.png',
                'shape_image' => '/images/shape.png',
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            $faqSettingId = DB::table('region_package_faq_settings')->insertGetId([
                'region_package_page_id' => $pageId,
                'label' => 'FAQ',
                'title' => 'Find what you want to know',
                'image_path' => '/images/girl_1779532683.png',
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            $faqItems = [
                [
                    'question' => 'What Devices Are Supported for Vbox TV?',
                    'answer' => 'Our VboxTV service is compatible with a wide range of devices, including Smart TVs (Samsung, LG, etc.), Streaming Devices (Firestick, Roku, Chromecast, NVIDIA Shield), Mobile Devices (Android, iOS), Computers (Windows, Mac), Gaming Consoles (PlayStation, Xbox). Simply download the app and start streaming on your preferred device.',
                ],
                [
                    'question' => 'Do I Need Technical Skills to Set Up IPTV?',
                    'answer' => 'No. Our IPTV service is designed to be user-friendly. You can download the app on your TV and follow simple on-screen steps. We also provide step-by-step guides and support if you need help.',
                ],
                [
                    'question' => 'How Can I Get Technical Support for IPTV?',
                    'answer' => 'We offer 24/7 technical support. You can reach us via phone, email, or live chat. Our team is ready to help with setup, troubleshooting, and any questions about your service.',
                ],
                [
                    'question' => 'What Channels Are Included in Your IPTV Service?',
                    'answer' => 'Our service includes 1000+ channels in FHD, including local news, sports, entertainment, and international content. You also get access to thousands of movies and VOD titles.',
                ],
                [
                    'question' => 'Can I Watch Live Sports on IPTV?',
                    'answer' => 'Yes. We include popular sports channels and PPV events so you can watch live sports, matches, and major tournaments in high quality.',
                ],
            ];

            foreach ($faqItems as $index => $item) {
                DB::table('region_package_faq_items')->insert([
                    'region_package_faq_setting_id' => $faqSettingId,
                    'sort_order' => $index,
                    'question' => $item['question'],
                    'answer' => $item['answer'],
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }
        }
    }
};
