<?php
/**
 * Zoviant Technology Theme Functions
 *
 * @package Zoviant
 */

defined( 'ABSPATH' ) || exit;

define( 'ZOVIANT_VERSION', '1.0.0' );
define( 'ZOVIANT_DIR', get_template_directory() );
define( 'ZOVIANT_URI', get_template_directory_uri() );

// ──────────────────────────────────────────────
// Theme Setup
// ──────────────────────────────────────────────
function zoviant_setup() {
	load_theme_textdomain( 'zoviant', ZOVIANT_DIR . '/languages' );

	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'custom-logo', [
		'height'      => 60,
		'width'       => 200,
		'flex-height' => true,
		'flex-width'  => true,
	] );
	add_theme_support( 'html5', [ 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' ] );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'wp-block-styles' );
	add_theme_support( 'align-wide' );
	add_theme_support( 'automatic-feed-links' );

	register_nav_menus( [
		'primary'  => __( 'Primary Navigation', 'zoviant' ),
		'footer'   => __( 'Footer Navigation', 'zoviant' ),
	] );
}
add_action( 'after_setup_theme', 'zoviant_setup' );

// ──────────────────────────────────────────────
// Enqueue Assets
// ──────────────────────────────────────────────
function zoviant_scripts() {
	wp_enqueue_style( 'zoviant-fonts', 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Inter:wght@400;500;600&display=swap', [], null );
	wp_enqueue_style( 'zoviant-main', ZOVIANT_URI . '/assets/css/main.css', [ 'zoviant-fonts' ], ZOVIANT_VERSION );
	wp_enqueue_script( 'zoviant-main', ZOVIANT_URI . '/assets/js/main.js', [], ZOVIANT_VERSION, true );

	wp_localize_script( 'zoviant-main', 'zoviantData', [
		'ajaxUrl' => admin_url( 'admin-ajax.php' ),
		'nonce'   => wp_create_nonce( 'zoviant_nonce' ),
		'siteUrl' => get_site_url(),
	] );

	if ( is_singular() && comments_open() && get_option( 'thread_comments' ) ) {
		wp_enqueue_script( 'comment-reply' );
	}
}
add_action( 'wp_enqueue_scripts', 'zoviant_scripts' );

// ──────────────────────────────────────────────
// SEO: Structured Data (Schema.org)
// ──────────────────────────────────────────────
function zoviant_schema_markup() {
	$schema = [
		'@context'        => 'https://schema.org',
		'@type'           => 'ProfessionalService',
		'name'            => get_bloginfo( 'name' ),
		'description'     => get_bloginfo( 'description' ),
		'url'             => home_url(),
		'logo'            => [
			'@type' => 'ImageObject',
			'url'   => ZOVIANT_URI . '/assets/images/logo.png',
		],
		'sameAs'          => [
			'https://www.facebook.com/zoviant',
			'https://twitter.com/zoviant',
			'https://www.linkedin.com/company/zoviant',
		],
		'contactPoint'    => [
			'@type'             => 'ContactPoint',
			'telephone'         => '+91-989-900-7860',
			'email'             => 'info@zoviant.com',
			'contactType'       => 'customer support',
			'availableLanguage' => [ 'English' ],
		],
		'serviceType'     => [
			'Web Design & Development',
			'E-Commerce Development',
			'Mobile App Development',
			'Search Engine Optimization',
			'Social Media Marketing',
			'Content Management Systems',
		],
		'areaServed'      => 'Worldwide',
		'priceRange'      => '$$',
	];

	echo '<script type="application/ld+json">' . wp_json_encode( $schema, JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT ) . '</script>' . "\n";
}
add_action( 'wp_head', 'zoviant_schema_markup' );

// ──────────────────────────────────────────────
// SEO: Meta Tags
// ──────────────────────────────────────────────
function zoviant_meta_tags() {
	$description = is_singular()
		? wp_strip_all_tags( get_the_excerpt() )
		: get_bloginfo( 'description' );

	$og_image = is_singular() && has_post_thumbnail()
		? get_the_post_thumbnail_url( null, 'large' )
		: ZOVIANT_URI . '/assets/images/og-default.jpg';

	$title = is_singular() ? get_the_title() . ' — ' . get_bloginfo( 'name' ) : get_bloginfo( 'name' ) . ' — ' . get_bloginfo( 'description' );
	?>
	<meta name="description" content="<?php echo esc_attr( $description ); ?>">
	<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
	<link rel="canonical" href="<?php echo esc_url( get_canonical_url() ); ?>">

	<!-- Open Graph / Facebook -->
	<meta property="og:type" content="<?php echo is_singular() ? 'article' : 'website'; ?>">
	<meta property="og:url" content="<?php echo esc_url( get_permalink() ); ?>">
	<meta property="og:title" content="<?php echo esc_attr( $title ); ?>">
	<meta property="og:description" content="<?php echo esc_attr( $description ); ?>">
	<meta property="og:image" content="<?php echo esc_url( $og_image ); ?>">
	<meta property="og:site_name" content="<?php echo esc_attr( get_bloginfo( 'name' ) ); ?>">

	<!-- Twitter Card -->
	<meta name="twitter:card" content="summary_large_image">
	<meta name="twitter:title" content="<?php echo esc_attr( $title ); ?>">
	<meta name="twitter:description" content="<?php echo esc_attr( $description ); ?>">
	<meta name="twitter:image" content="<?php echo esc_url( $og_image ); ?>">

	<!-- GEO: Generative Engine Optimization signals -->
	<meta name="author" content="Zoviant Technology">
	<meta name="entity" content="Zoviant Technology">
	<meta name="entity-type" content="Digital Agency">
	<meta name="expertise" content="Web Design, Web Development, SEO, Mobile Apps, E-Commerce, Social Media Marketing">
	<?php
}
add_action( 'wp_head', 'zoviant_meta_tags', 5 );

// ──────────────────────────────────────────────
// Widget Areas
// ──────────────────────────────────────────────
function zoviant_widgets_init() {
	$sidebars = [
		[
			'id'          => 'sidebar-1',
			'name'        => __( 'Blog Sidebar', 'zoviant' ),
			'description' => __( 'Widgets in the blog sidebar.', 'zoviant' ),
		],
		[
			'id'          => 'footer-1',
			'name'        => __( 'Footer Column 1', 'zoviant' ),
			'description' => __( 'First footer widget area.', 'zoviant' ),
		],
		[
			'id'          => 'footer-2',
			'name'        => __( 'Footer Column 2', 'zoviant' ),
			'description' => __( 'Second footer widget area.', 'zoviant' ),
		],
		[
			'id'          => 'footer-3',
			'name'        => __( 'Footer Column 3', 'zoviant' ),
			'description' => __( 'Third footer widget area.', 'zoviant' ),
		],
	];

	foreach ( $sidebars as $sidebar ) {
		register_sidebar( array_merge( $sidebar, [
			'before_widget' => '<div id="%1$s" class="widget %2$s">',
			'after_widget'  => '</div>',
			'before_title'  => '<h3 class="widget-title">',
			'after_title'   => '</h3>',
		] ) );
	}
}
add_action( 'widgets_init', 'zoviant_widgets_init' );

// ──────────────────────────────────────────────
// Custom Post Types
// ──────────────────────────────────────────────
function zoviant_register_post_types() {
	// Portfolio
	register_post_type( 'portfolio', [
		'label'       => __( 'Portfolio', 'zoviant' ),
		'public'      => true,
		'has_archive' => true,
		'menu_icon'   => 'dashicons-portfolio',
		'supports'    => [ 'title', 'editor', 'thumbnail', 'excerpt', 'custom-fields' ],
		'rewrite'     => [ 'slug' => 'work' ],
		'show_in_rest' => true,
	] );

	// Testimonials
	register_post_type( 'testimonial', [
		'label'       => __( 'Testimonials', 'zoviant' ),
		'public'      => false,
		'show_ui'     => true,
		'menu_icon'   => 'dashicons-format-quote',
		'supports'    => [ 'title', 'editor', 'thumbnail', 'custom-fields' ],
		'show_in_rest' => true,
	] );
}
add_action( 'init', 'zoviant_register_post_types' );

// ──────────────────────────────────────────────
// Excerpt
// ──────────────────────────────────────────────
add_filter( 'excerpt_length', fn() => 25 );
add_filter( 'excerpt_more', fn() => '&hellip;' );

// ──────────────────────────────────────────────
// Image Sizes
// ──────────────────────────────────────────────
add_image_size( 'zoviant-hero', 1920, 900, true );
add_image_size( 'zoviant-card', 600, 400, true );
add_image_size( 'zoviant-thumb', 400, 300, true );

// ──────────────────────────────────────────────
// Helper: Get Canonical URL
// ──────────────────────────────────────────────
function get_canonical_url() {
	global $wp;
	return home_url( add_query_arg( [], $wp->request ) );
}

// ──────────────────────────────────────────────
// AEO: FAQ Schema for pages with FAQ blocks
// ──────────────────────────────────────────────
function zoviant_faq_schema() {
	if ( ! is_singular() ) return;

	global $post;
	if ( ! has_block( 'core/details', $post ) ) return;

	$blocks = parse_blocks( $post->post_content );
	$faqs   = [];

	foreach ( $blocks as $block ) {
		if ( $block['blockName'] === 'core/details' ) {
			$summary = wp_strip_all_tags( $block['attrs']['summary'] ?? '' );
			$answer  = wp_strip_all_tags( render_block( $block ) );
			if ( $summary && $answer ) {
				$faqs[] = [
					'@type'          => 'Question',
					'name'           => $summary,
					'acceptedAnswer' => [
						'@type' => 'Answer',
						'text'  => $answer,
					],
				];
			}
		}
	}

	if ( empty( $faqs ) ) return;

	$schema = [
		'@context'   => 'https://schema.org',
		'@type'      => 'FAQPage',
		'mainEntity' => $faqs,
	];

	echo '<script type="application/ld+json">' . wp_json_encode( $schema, JSON_UNESCAPED_SLASHES ) . '</script>' . "\n";
}
add_action( 'wp_head', 'zoviant_faq_schema' );

// ──────────────────────────────────────────────
// Performance: Preconnect & Resource Hints
// ──────────────────────────────────────────────
function zoviant_resource_hints( $hints, $relation_type ) {
	if ( 'preconnect' === $relation_type ) {
		$hints[] = [ 'href' => 'https://fonts.googleapis.com' ];
		$hints[] = [ 'href' => 'https://fonts.gstatic.com', 'crossorigin' => 'anonymous' ];
	}
	return $hints;
}
add_filter( 'wp_resource_hints', 'zoviant_resource_hints', 10, 2 );
