<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
	<meta http-equiv="X-UA-Compatible" content="IE=edge">
	<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<a class="skip-link screen-reader-text" href="#main-content"><?php esc_html_e( 'Skip to content', 'zoviant' ); ?></a>

<!-- ════════ HEADER ════════ -->
<header id="site-header" class="site-header" role="banner" itemscope itemtype="https://schema.org/WPHeader">

	<div class="header-inner container">

		<!-- Logo -->
		<div class="site-branding" itemscope itemtype="https://schema.org/Organization">
			<a href="<?php echo esc_url( home_url( '/' ) ); ?>" rel="home" class="logo-link" itemprop="url" aria-label="<?php bloginfo( 'name' ); ?> — Home">
				<?php
				if ( has_custom_logo() ) {
					the_custom_logo();
				} else {
					echo '<span class="logo-text" itemprop="name">' . esc_html( get_bloginfo( 'name' ) ) . '</span>';
				}
				?>
			</a>
			<meta itemprop="name" content="<?php echo esc_attr( get_bloginfo( 'name' ) ); ?>">
		</div><!-- .site-branding -->

		<!-- Primary Navigation -->
		<nav id="primary-nav" class="primary-nav" role="navigation" aria-label="<?php esc_attr_e( 'Primary Navigation', 'zoviant' ); ?>" itemscope itemtype="https://schema.org/SiteNavigationElement">
			<?php
			wp_nav_menu( [
				'theme_location' => 'primary',
				'menu_id'        => 'primary-menu',
				'menu_class'     => 'nav-menu',
				'container'      => false,
				'fallback_cb'    => function() {
					echo '<ul class="nav-menu">';
					echo '<li><a href="' . esc_url( home_url( '/' ) ) . '">Home</a></li>';
					echo '<li><a href="' . esc_url( home_url( '/expertise/' ) ) . '">Expertise</a></li>';
					echo '<li><a href="' . esc_url( home_url( '/work/' ) ) . '">Work</a></li>';
					echo '<li><a href="' . esc_url( home_url( '/process/' ) ) . '">Process</a></li>';
					echo '<li><a href="' . esc_url( home_url( '/blog/' ) ) . '">Blog</a></li>';
					echo '<li><a href="' . esc_url( home_url( '/contact/' ) ) . '" class="nav-cta">Get a Quote</a></li>';
					echo '</ul>';
				},
			] );
			?>
		</nav>

		<!-- Mobile Toggle -->
		<button class="mobile-menu-toggle" aria-expanded="false" aria-controls="primary-nav" aria-label="<?php esc_attr_e( 'Toggle menu', 'zoviant' ); ?>">
			<span class="bar"></span>
			<span class="bar"></span>
			<span class="bar"></span>
		</button>

	</div><!-- .header-inner -->

</header><!-- #site-header -->

<main id="main-content" class="site-main" role="main" tabindex="-1">
