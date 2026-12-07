=== WorldPulse AI Employee by ChatAgentix - Chat, Web Voice, Phone & Ecommerce ===
Contributors: chatagentix
Tags: ai chatbot, live chat, voice, ecommerce, woocommerce
Requires at least: 5.0
Tested up to: 7.1
Requires PHP: 7.4
Stable tag: 1.6.1
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

AI employee for your site: chat and voice in 100+ languages, WooCommerce product help, and the same agent on your social media inbox.

== Description ==

ChatAgentix puts an AI employee on your WordPress site. It greets visitors, answers questions about your business by chat or by voice, and on WooCommerce stores it helps shoppers find products and add them to the cart.

This plugin connects your site to the ChatAgentix service. You need a ChatAgentix account (a free plan is available) and the Widget ID of the agent you create there. No API key is stored in WordPress.

= What the plugin does on your site =

* **AI chat** - a chat button on the pages you choose, answering from the business information you give your agent
* **AI voice** - visitors can talk to the same agent out loud from the chat window
* **100+ languages** - the agent replies in the visitor's language
* **Ecommerce help for WooCommerce** - product search, product details, categories and add to cart from the conversation
* **Display rules** - show or hide the agent by page and by user role
* **Shortcode and sidebar widget** - place an "open chat" button anywhere with `[chatai_widget]`

Every feature in the plugin works on every plan. Message and voice allowances are set by your ChatAgentix plan, not by the plugin.

= One AI employee, more than your website =

The agent you connect here lives in your ChatAgentix account. From the ChatAgentix dashboard the same agent can also:

* Reply to social media messages on Facebook Messenger, Instagram and WhatsApp
* Answer your business phone line and text messages
* Book appointments and keep a contact record of who it talked to

Those channels are set up in the ChatAgentix dashboard and do not need this plugin.

= Ecommerce: what shoppers can do =

With WooCommerce active, a shopper can:

* Search products: "Show me running shoes under $100"
* Ask about a product: price, description, availability
* Add to cart: "Add this to my cart"
* Browse categories

Cart actions run in the shopper's own WooCommerce session. The plugin does not read orders or customer accounts.

= How it works =

1. Create an account at chatagentix.com
2. Create an agent and copy its Widget ID
3. Install this plugin and paste the Widget ID under Settings → ChatAgentix Widget
4. Turn on "Enable Widget" and save

== Installation ==

1. Install the plugin from the WordPress Plugins screen, or upload the plugin folder to `/wp-content/plugins/`
2. Activate the plugin through the Plugins screen
3. Go to Settings → ChatAgentix Widget
4. Enter the Widget ID from your ChatAgentix dashboard
5. Check "Enable Widget" and save

== Frequently Asked Questions ==

= Do I need an API key? =

No. You only need the Widget ID from your ChatAgentix dashboard. The Widget ID is a public identifier, not a secret.

= Is it free? =

The plugin is free. ChatAgentix has a free plan and no card is needed to start. Paid plans add more messages, voice minutes and phone answering. Current plans: https://chatagentix.com/pricing

= Does it work with WooCommerce? =

Yes. When WooCommerce is active the agent can search products, show details and add items to the shopper's cart. Nothing extra to configure.

= Does it handle social media? =

The plugin itself adds the agent to your WordPress site. Social media inboxes (Messenger, Instagram, WhatsApp) are connected in the ChatAgentix dashboard and are answered by the same agent.

= What languages are supported? =

Over 100, including English, Spanish, French, German, Portuguese, Chinese, Japanese, Korean, Arabic, Hindi and Turkish. The agent detects the visitor's language.

= Can I change how the chat looks? =

Yes. Colors, position, title, welcome message and voice are set in the ChatAgentix dashboard, so they stay the same everywhere the agent appears.

= Can I control where the agent appears? =

Yes. Display rules let you show or hide it on specific pages or for specific user roles.

= I used the older "ChatAgentix Widget" plugin. What changes? =

Nothing in your settings. Version 1.4.0 is the same plugin under a new name. Install it, deactivate and delete the old "chatai-widget" copy, and your Widget ID and display rules are kept. The `[chatai_widget]` shortcode still works.

== Screenshots ==

1. The AI employee answering a shopper on a WooCommerce product page
2. Admin settings - Basic configuration
3. Admin settings - Appearance (managed in the ChatAgentix dashboard)
4. Admin settings - Display rules

== External services ==

This plugin connects your WordPress site to ChatAgentix, a hosted AI chat service, so the widget can answer your visitors' questions. You must create an account at chatagentix.com (a free plan is available) and enter a Widget ID for the plugin to do anything.

What is loaded and sent, and when:

* **Chat widget script** — On front-end pages where the widget is enabled, the plugin loads the widget script from `https://chatagentix.com/api/widget/<your-widget-id>/embed`.
* **Chat messages** — When a visitor sends a message, the message text and conversation metadata are sent to the ChatAgentix API (`https://chatagentix.com`) to generate an AI reply. Voice features additionally stream audio to that service.
* **Anonymous analytics** — Basic widget events (opened, closed, message sent) and the page URL may be sent to ChatAgentix.
* **WooCommerce data (only if WooCommerce is active)** — When a visitor uses shopping features, product, category, and the visitor's own cart data may be exchanged with ChatAgentix to power product search and recommendations.

* **Catalog change notice (only if WooCommerce is active)** — When a product is added, edited, deleted or its stock changes, the plugin sends your Widget ID (no product or customer data) to `https://chatagentix.com/api/public/catalog/<your-widget-id>/changed`, at most once every 5 minutes, so your agent re-reads your catalog.

No data is sent until you configure a Widget ID and the widget is displayed.

* Service provider: ChatAgentix — https://chatagentix.com
* Terms of Service: https://chatagentix.com/terms-of-use
* Privacy Policy: https://chatagentix.com/privacy-policy

== Changelog ==

= 1.6.1 =
* All translatable strings now use the plugin's WordPress.org text domain

= 1.6.0 =
* The agent now sees the shopper's real WooCommerce cart and adds the exact size or color they ask for
* Stock counts are shared only when your store shows them to shoppers (Stock display format setting)
* Updated the plugin listing name and identifiers for the WordPress.org submission

= 1.5.0 =
* Product and stock changes now update your agent's catalog within minutes

= 1.4.0 =
* Renamed to "ChatAgentix AI Employee – Chat, Voice & Ecommerce". Settings, the shortcode and the sidebar widget are unchanged
* Admin styles and the WooCommerce page context are now loaded through the WordPress script and style queue
* Removed unused code left from early versions

= 1.3.1 =
* Tested with WordPress 7.1 and WooCommerce 11.3
* Declares compatibility with WooCommerce High-Performance Order Storage and the block cart and checkout, so WooCommerce no longer lists the plugin as incompatible
* Corrected the Terms and Privacy links and the Widget ID instructions; plan details now link to the live pricing page
* Passes the official WordPress Plugin Check with no errors or warnings (output escaping, text domain, prefixed names)

= 1.3.0 =
* Widget IDs in the current format (long codes with dashes) are accepted; older wgt_ IDs keep working
* The [chatai_widget] shortcode and sidebar widget now show a button that opens the hosted chat
* One display rule for the automatic widget, the shortcode and the WooCommerce context
* "Test Widget Connection" checks the real widget script and never asks for an API key

= 1.2.0 =
* Added a fully working admin settings experience: tabbed navigation, WordPress color pickers, live appearance preview, copy-to-clipboard snippet buttons, and a "Test Widget Connection" check
* Security: the WooCommerce cart REST endpoints now require a valid REST nonce and are no longer world-accessible; product lookups remain read-only/public
* Hardened input sanitization and output escaping throughout the WooCommerce integration
* Removed an unused legacy front-end script in favor of the maintained hosted widget
* Updated compatibility headers (WordPress and WooCommerce) and documented the external ChatAgentix service

= 1.1.0 =
* Updated branding to ChatAgentix
* Added WooCommerce integration (automatic)
* Simplified setup - removed API keys/URLs
* Enhanced multilingual documentation
* Added voice chat support
* Bug fixes and performance improvements

= 1.0.0 =
* Initial release
* Multilingual support (100+ languages)
* Customizable appearance
* Display rules

== Upgrade Notice ==

= 1.6.1 =
Translation text domain now matches the plugin slug.

= 1.6.0 =
The agent now works with the shopper's real cart and product options. Stock counts follow your store's display setting.

= 1.5.0 =
Your agent now sees stock and product changes within minutes.

= 1.4.0 =
New plugin name; your settings are kept. If the older "chatai-widget" copy is installed, delete it after activating this one.

= 1.3.1 =
Compatibility update for WordPress 7.1 and WooCommerce 11.3. Recommended for all users.

== Privacy Policy ==

ChatAgentix processes chat messages to provide AI responses. Conversations are stored in your ChatAgentix account so you can review them. See our privacy policy at https://chatagentix.com/privacy-policy for details.

== Support ==

* Email: support@chatagentix.com
* Dashboard: https://chatagentix.com/dashboard
* Website: https://chatagentix.com
