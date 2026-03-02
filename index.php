<?php
/**
 * Main Index Template — Blog fallback
 *
 * @package Zoviant
 */
get_header();
?>

<div class="container page-wrap" style="padding-top: calc(var(--header-h) + 3rem); padding-bottom: 5rem;">

	<?php if ( have_posts() ) : ?>

	<header class="section-header" style="text-align:left;max-width:100%;margin-bottom:2rem;">
		<span class="section-eyebrow">Latest Articles</span>
		<h1 class="section-title"><?php the_archive_title(); ?></h1>
		<?php if ( get_the_archive_description() ) : ?>
			<p class="section-subtitle"><?php the_archive_description(); ?></p>
		<?php endif; ?>
	</header>

	<div class="blog-grid">
		<?php while ( have_posts() ) : the_post(); ?>
		<article id="post-<?php the_ID(); ?>" <?php post_class( 'blog-card' ); ?> itemscope itemtype="https://schema.org/BlogPosting">
			<?php if ( has_post_thumbnail() ) : ?>
			<a href="<?php the_permalink(); ?>" class="blog-thumb-link" tabindex="-1" aria-hidden="true">
				<?php the_post_thumbnail( 'zoviant-card', [ 'class' => 'blog-thumb', 'itemprop' => 'image', 'loading' => 'lazy' ] ); ?>
			</a>
			<?php endif; ?>
			<div class="blog-content">
				<div class="blog-meta">
					<time datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>" itemprop="datePublished"><?php echo esc_html( get_the_date() ); ?></time>
					<?php if ( has_category() ) : ?> &middot; <?php the_category( ', ' ); ?><?php endif; ?>
				</div>
				<h2 class="blog-title" itemprop="headline"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
				<div class="blog-excerpt" itemprop="description"><?php the_excerpt(); ?></div>
				<a href="<?php the_permalink(); ?>" class="service-link" itemprop="url">
					Read more <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
				</a>
			</div>
		</article>
		<?php endwhile; ?>
	</div>

	<?php the_posts_pagination( [ 'mid_size' => 2, 'prev_text' => '&larr; Newer', 'next_text' => 'Older &rarr;' ] ); ?>

	<?php else : ?>
		<p><?php esc_html_e( 'No posts found.', 'zoviant' ); ?></p>
	<?php endif; ?>

</div>

<style>
.blog-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 2rem; }
.blog-card { background: var(--color-bg); border: 1px solid var(--color-border); border-radius: var(--radius-lg); overflow: hidden; transition: all var(--transition); }
.blog-card:hover { box-shadow: var(--shadow-lg); transform: translateY(-4px); }
.blog-thumb { width: 100%; aspect-ratio: 3/2; object-fit: cover; }
.blog-thumb-link { display: block; overflow: hidden; }
.blog-content { padding: 1.5rem; }
.blog-meta { font-size: .8125rem; color: var(--color-muted); margin-bottom: .75rem; }
.blog-title { font-size: 1.125rem; font-weight: 700; margin-bottom: .75rem; line-height: 1.35; }
.blog-title a { color: var(--color-dark); transition: color var(--transition); }
.blog-title a:hover { color: var(--color-orange); }
.blog-excerpt { font-size: .9375rem; color: var(--color-body); line-height: 1.7; margin-bottom: 1rem; }
</style>

<?php get_footer(); ?>
