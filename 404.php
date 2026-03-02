<?php
/**
 * 404 Template
 *
 * @package Zoviant
 */
get_header();
?>

<div class="error-404-wrap">
	<div class="container error-404-inner">
		<div class="error-code" aria-hidden="true">404</div>
		<h1 class="error-title"><?php esc_html_e( 'Page Not Found', 'zoviant' ); ?></h1>
		<p class="error-desc"><?php esc_html_e( "The page you're looking for doesn't exist or has been moved. Let's get you back on track.", 'zoviant' ); ?></p>
		<div class="error-actions">
			<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="btn btn-primary btn-lg"><?php esc_html_e( 'Back to Home', 'zoviant' ); ?></a>
			<a href="<?php echo esc_url( home_url( '/contact/' ) ); ?>" class="btn btn-outline btn-lg"><?php esc_html_e( 'Contact Us', 'zoviant' ); ?></a>
		</div>
	</div>
</div>

<style>
.error-404-wrap {
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: calc(var(--header-h) + 3rem) 0 5rem;
  background: var(--color-bg-soft);
  text-align: center;
}
.error-code {
  font-family: var(--font-head);
  font-size: clamp(6rem, 15vw, 12rem);
  font-weight: 900;
  line-height: 1;
  background: linear-gradient(135deg, var(--color-orange), var(--color-blue));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: -0.04em;
  margin-bottom: 1rem;
}
.error-title { font-size: clamp(1.5rem, 3vw, 2.5rem); font-weight: 800; color: var(--color-dark); margin-bottom: 1rem; }
.error-desc  { font-size: 1.0625rem; color: var(--color-muted); max-width: 500px; margin: 0 auto 2.5rem; line-height: 1.7; }
.error-actions { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }
</style>

<?php get_footer(); ?>
