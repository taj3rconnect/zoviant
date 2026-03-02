<?php
/**
 * Default Page Template
 *
 * @package Zoviant
 */
get_header();
?>

<?php while ( have_posts() ) : the_post(); ?>

<div class="page-hero">
	<div class="container">
		<h1 class="page-hero-title" itemprop="name"><?php the_title(); ?></h1>
		<?php if ( has_excerpt() ) : ?><p class="page-hero-desc"><?php the_excerpt(); ?></p><?php endif; ?>
	</div>
</div>

<div class="container page-content-wrap" itemprop="mainContentOfPage">
	<div class="page-entry">
		<?php the_content(); ?>
	</div>
</div>

<?php endwhile; ?>

<style>
.page-hero { background: var(--color-dark); padding: calc(var(--header-h) + 4rem) 0 3rem; }
.page-hero-title { font-size: clamp(2rem, 4vw, 3.5rem); font-weight: 800; color: #fff; letter-spacing: -0.025em; margin-bottom: .75rem; }
.page-hero-desc { font-size: 1.125rem; color: rgba(255,255,255,.65); max-width: 580px; }
.page-content-wrap { padding-top: 3.5rem; padding-bottom: 5rem; }
.page-entry { max-width: 780px; font-size: 1.0625rem; line-height: 1.85; color: var(--color-body); }
.page-entry h2, .page-entry h3 { color: var(--color-dark); margin: 2rem 0 1rem; font-weight: 700; }
.page-entry p { margin-bottom: 1.5rem; }
.page-entry a { color: var(--color-orange); text-decoration: underline; }
.page-entry ul, .page-entry ol { padding-left: 1.5rem; margin-bottom: 1.5rem; li { margin-bottom: .5rem; } }
</style>

<?php get_footer(); ?>
