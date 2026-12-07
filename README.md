# WorldPulse AI Employee by ChatAgentix - Chat, Web Voice, Phone & Ecommerce

**Add AI-powered multilingual chat to your WordPress site in 2 minutes.**

## 🚀 Dead Simple Setup

1. Install and activate plugin
2. Get your Widget ID from ChatAgentix dashboard
3. Paste Widget ID in Settings → ChatAgentix Widget
4. Enable widget and save
5. Done!

**No API keys. No complex configuration. Just your Widget ID.**

## 🌟 Features

### Core Features
- ✅ **100+ Languages** - Automatic language detection and response
- ✅ **WooCommerce Integration** - Product search, recommendations, add to cart
- ✅ **Zero Configuration** - Works out of the box
- ✅ **White-Label Option** - Remove branding on Pro/Enterprise plans
- ✅ **Customizable Design** - Colors, position, welcome message
- ✅ **Smart Display Rules** - Show/hide on specific pages or user roles

### WooCommerce Capabilities (Auto-Enabled)

When WooCommerce is installed, customers can:

- 🔍 **Search products** - "Show me running shoes under $100"
- 📦 **Get product details** - Prices, specs, availability
- 🛒 **Add to cart** - "Add this to my cart"
- 💡 **Get recommendations** - "What's your best laptop?"
- 📁 **Browse categories** - Navigate your catalog

**Example conversation:**
```
Customer: "Do you have wireless headphones?"
Bot: "Yes! I found 5 wireless headphones. Here are our top sellers:
1. Sony WH-1000XM4 - $349 ⭐4.8/5
2. Bose QuietComfort 45 - $329 ⭐4.7/5
Would you like details on any of these?"

Customer: "Tell me about the Sony one"
Bot: "The Sony WH-1000XM4 ($349) features industry-leading noise cancellation...
[Full product details]
Would you like to add this to your cart?"

Customer: "Yes"
Bot: "Added! Your cart total is $349. Ready to checkout?"
```

### Multilingual Support (Auto-Enabled)

Responds in customer's language automatically:

- English, Spanish, French, German, Italian, Portuguese
- Chinese, Japanese, Korean, Arabic, Russian, Turkish
- Hindi, Vietnamese, Thai, Indonesian, Polish
- And 80+ more languages!

**No configuration needed - just works!**

## 📋 Requirements

- WordPress 5.0+
- PHP 7.4+
- ChatAgentix Widget ID (get free at chatagentix.com)
- WooCommerce (optional, for e-commerce features)

## 🔧 Installation

### Via WordPress Admin

1. Download plugin ZIP from your ChatAgentix dashboard
2. Go to WordPress Admin → Plugins → Add New → Upload Plugin
3. Upload ZIP file and activate
4. Go to Settings → ChatAgentix Widget
5. Enter your Widget ID
6. Enable widget and save

### Manual Installation

1. Download and unzip plugin
2. Upload the `worldpulse-ai-employee-chat-voice-phone` folder to `/wp-content/plugins/`
3. Activate via WordPress Admin → Plugins
4. Configure as above

## ⚙️ Configuration

### Step 1: Get Widget ID

1. Go to https://chatagentix.com/dashboard
2. Create a widget (if you haven't already)
3. Copy your Widget ID (a long code like `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`)

### Step 2: Configure Plugin

1. WordPress Admin → Settings → ChatAgentix Widget
2. **Basic Settings**:
   - Paste Widget ID
   - Enable widget
   - Set welcome message and title
3. **Appearance** (optional):
   - Choose position (bottom-right, bottom-left, etc.)
   - Set colors to match your brand
4. **Display Rules** (optional):
   - Show on specific pages only
   - Hide on specific pages
   - Choose which user roles see the widget
5. **Save Settings**

That's it! No API keys, no URLs, nothing else needed.

## 💬 Usage

### Automatic (Recommended)

Once enabled, the widget appears automatically on your site as a floating chat button.

### Shortcode (Optional)

Add inline chat to any page or post:

```
[chatai_widget widget_id="your-widget-id" height="400px"]
```

### WordPress Widget (Optional)

1. Appearance → Widgets
2. Add "ChatAgentix Widget" to sidebar
3. Enter Widget ID and save

## 🔒 Subscription Plans

Plans change over time, so they are not copied here. The free plan needs no card.
See the current plans and what each includes at https://chatagentix.com/pricing

## 🛠️ Troubleshooting

### Widget not showing?
- ✅ Check "Enable Widget" is checked
- ✅ Verify Widget ID is correct (a long code like `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`)
- ✅ Check Display Rules settings
- ✅ Clear WordPress cache

### Chat not responding?
- ✅ Check subscription status at chatagentix.com/dashboard
- ✅ Verify monthly message limit not exceeded
- ✅ Check internet connection

### WooCommerce features not working?
- ✅ Verify WooCommerce is installed and activated
- ✅ Check WooCommerce REST API is enabled
- ✅ Clear WooCommerce cache

## 📞 Support

- **Email**: support@chatagentix.com
- **Dashboard**: https://chatagentix.com/dashboard
- **Website**: https://chatagentix.com

## 📝 Changelog

### Version 1.6.0
- Updated the plugin listing name and identifiers for the WordPress.org submission

### Version 1.4.0
- Renamed to "ChatAgentix AI Employee – Chat, Voice & Ecommerce"; settings, shortcode and sidebar widget unchanged
- Admin styles and WooCommerce page context load through the WordPress queue

### Version 1.3.1
- Tested with WordPress 7.1 and WooCommerce 11.3
- Declares compatibility with WooCommerce High-Performance Order Storage and the block cart/checkout
- Corrected Terms/Privacy links and Widget ID instructions; plans link to the live pricing page

### Version 1.3.0
- Current Widget ID format accepted (older wgt_ IDs keep working)
- Shortcode and sidebar widget show a button that opens the hosted chat
- Connection test checks the real widget script

### Version 1.2.0
- Working admin settings UI (tabs, color pickers, live preview, copy buttons, connection test)
- Secured WooCommerce cart REST endpoints with nonce verification
- Hardened sanitization/escaping across the WooCommerce integration
- Removed unused legacy front-end script; hosted widget is the single source of truth
- Updated WordPress/WooCommerce compatibility headers and documented the external service

### Version 1.1.0
- Updated branding to ChatAgentix
- Added WooCommerce integration (automatic)
- Simplified setup - removed API keys/URLs
- Enhanced multilingual documentation
- Bug fixes and performance improvements

### Version 1.0.0
- Initial release
- Multilingual support (100+ languages)
- Customizable appearance
- Display rules

## 📄 License

GPL v2 or later

---

## What Makes This Different?

**Other chat plugins:** Require API keys, complex setup, limited languages, no e-commerce integration

**ChatAgentix:** Just paste Widget ID. Done. 100+ languages automatically. WooCommerce works out of the box.

**Setup time:**
- Other plugins: 30-60 minutes
- ChatAgentix: 2 minutes

Get started at **https://chatagentix.com** 🚀
