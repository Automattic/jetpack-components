import logo from './social-logo.tsx';
/**
 * Get the Social pricing table shared by My Jetpack and the Social dashboard.
 *
 * @return Social plans and features.
 */
export declare function getSocialConfig(): {
    title: import("@wordpress/i18n").TransformedText<"Publish once. Share everywhere.">;
    logo: typeof logo;
    bundle: string;
    features: ({
        name: import("@wordpress/i18n").TransformedText<"Automatically share your posts and products on social media">;
        free: {
            included: boolean;
        };
        paid: {
            included: boolean;
        };
        bundle: {
            included: boolean;
            label: import("@wordpress/i18n").TransformedText<"All Social features">;
        };
        tooltipInfo?: undefined;
    } | {
        name: import("@wordpress/i18n").TransformedText<"Post to multiple channels at once">;
        free: {
            included: boolean;
        };
        paid: {
            included: boolean;
        };
        bundle: {
            included: boolean;
            label: import("@wordpress/i18n").TransformedText<"Detailed stats and insights">;
        };
        tooltipInfo?: undefined;
    } | {
        name: import("@wordpress/i18n").TransformedText<"Manage all of your channels from a single hub">;
        free: {
            included: boolean;
        };
        paid: {
            included: boolean;
        };
        bundle: {
            included: boolean;
            label: import("@wordpress/i18n").TransformedText<"AI-powered writing and image generation">;
        };
        tooltipInfo?: undefined;
    } | {
        name: import("@wordpress/i18n").TransformedText<"Scheduled posts">;
        tooltipInfo: import("@wordpress/i18n").TransformedText<"Schedule your social media posts to publish at optimal times.">;
        free: {
            included: boolean;
        };
        paid: {
            included: boolean;
        };
        bundle: {
            included: boolean;
            label: import("@wordpress/i18n").TransformedText<"Instant site search">;
        };
    } | {
        name: import("@wordpress/i18n").TransformedText<"Share to 8 social networks">;
        tooltipInfo: import("@wordpress/i18n").TransformedText<"Share to Facebook, Instagram, Threads, Bluesky, LinkedIn, Mastodon, Tumblr, and Nextdoor.">;
        free: {
            included: boolean;
        };
        paid: {
            included: boolean;
        };
        bundle: {
            included: boolean;
            label: import("@wordpress/i18n").TransformedText<"Real-time backups and one-click restores">;
        };
    } | {
        name: import("@wordpress/i18n").TransformedText<"Recycle content">;
        tooltipInfo: import("@wordpress/i18n").TransformedText<"Repurpose, reuse or republish already published content.">;
        free: {
            included: boolean;
        };
        paid: {
            included: boolean;
        };
        bundle: {
            included: boolean;
            label: import("@wordpress/i18n").TransformedText<"Malware scanning and security protection">;
        };
    } | {
        name: import("@wordpress/i18n").TransformedText<"Automatically generate images for posts">;
        tooltipInfo: import("@wordpress/i18n").TransformedText<"Automatically create custom images, saving you hours of tedious work.">;
        free: {
            included: boolean;
        };
        paid: {
            included: boolean;
        };
        bundle: {
            included: boolean;
            label: import("@wordpress/i18n").TransformedText<"Spam filtering for comments and forms">;
        };
    } | {
        tooltipInfo?: undefined;
        name: import("@wordpress/i18n").TransformedText<"Upload custom images or videos with your posts">;
        free: {
            included: boolean;
        };
        paid: {
            included: boolean;
        };
        bundle: {
            included: boolean;
            label: import("@wordpress/i18n").TransformedText<"Site performance and SEO optimization">;
        };
    } | {
        tooltipInfo?: undefined;
        name: import("@wordpress/i18n").TransformedText<"Priority support">;
        free: {
            included: boolean;
        };
        paid: {
            included: boolean;
        };
        bundle: {
            included: boolean;
            label: import("@wordpress/i18n").TransformedText<"Video hosting (1TB, ad-free)">;
        };
    } | {
        tooltipInfo?: undefined;
        name: import("@wordpress/i18n").TransformedText<"Create reusable message templates">;
        free: {
            included: boolean;
        };
        paid: {
            included: boolean;
        };
        bundle: {
            included: boolean;
            label: import("@wordpress/i18n").TransformedText<"Priority support">;
        };
    } | {
        tooltipInfo?: undefined;
        name: import("@wordpress/i18n").TransformedText<"Customize each post per network">;
        free: {
            included: boolean;
        };
        paid: {
            included: boolean;
        };
        bundle: {
            included: boolean;
            label: string;
        };
    })[];
    tiers: {
        free: {
            name: import("@wordpress/i18n").TransformedText<"Free">;
            cta: import("@wordpress/i18n").TransformedText<"Start for Free">;
        };
        paid: {
            name: string;
            cta: import("@wordpress/i18n").TransformedText<"Get Social">;
        };
        bundle: {
            name: string;
            cta: import("@wordpress/i18n").TransformedText<"Get Complete">;
        };
    };
};
