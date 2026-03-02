<?php
/**
 * Single Post Template
 *
 * @package Zoviant
 */
get_header();
?>

<div class="single-wrap" style="padding-top: var(--header-h);">
<?php while ( have_posts() ) : the_post(); ?>

<article id="post-<?php the_ID(); ?>" <?php post_class(); ?> itemscope itemtype="https://schema.org/Article">

	<!-- Article Header -->
	<header class="article-hero">
		<div class="container">
			<div class="article-meta">
				<time datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>" itemprop="datePublished"><?php echo esc_html( get_the_date() ); ?></time>
				<?php if ( has_category() ) : ?>&middot;<?php the_category( ', ' ); ?><?php endif; ?>
				<meta itemprop="dateModified" content="<?php echo esc_attr( get_the_modified_date( 'c' ) ); ?>">
			</div>
			<h1 class="article-title" itemprop="headline"><?php the_title(); ?></h1>
			<?php if ( has_excerpt() ) : ?>
				<p class="article-desc" itemprop="description"><?php the_excerpt(); ?></p>
			<?php endif; ?>
			<div class="article-author" itemprop="author" itemscope itemtype="https://schema.org/Person">
				<?php echo get_avatar( get_the_author_meta( 'ID' ), 44, '', '', [ 'class' => 'author-avatar' ] ); ?>
				<span itemprop="name"><?php the_author(); ?></span>
			</div>
		</div>
	</header>

	<?php if ( has_post_thumbnail() ) : ?>
	<div class="article-featured-img">
		<div class="container">
			<?php the_post_thumbnail( 'zoviant-hero', [ 'itemprop' => 'image', 'loading' => 'eager' ] ); ?>
		</div>
	</div>
	<?php endif; ?>

	<!-- Article Body -->
	<div class="container article-layout">
		<div class="article-body" itemprop="articleBody">
			<?php the_content(); ?>
			<?php wp_link_pages(); ?>
		</div>
		<aside class="article-sidebar">
			<?php get_sidebar(); ?>
		</aside>
	</div>

	<!-- Tags -->
	<?php if ( has_tag() ) : ?>
	<div class="container" style="padding-bottom: 3rem;">
		<div class="article-tags"><?php the_tags( '<span class="tag-label">Tags:</span> ', ', ' ); ?></div>
	</div>
	<?php endif; ?>

</article>

<!-- Related Posts Schema -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": <?php echo wp_json_encode( get_the_title() ); ?>,
  "description": <?php echo wp_json_encode( wp_strip_all_tags( get_the_excerpt() ) ); ?>,
  "datePublished": "<?php echo esc_js( get_the_date( 'c' ) ); ?>",
  "dateModified": "<?php echo esc_js( get_the_modified_date( 'c' ) ); ?>",
  "author": { "@type": "Person", "name": <?php echo wp_json_encode( get_the_author() ); ?> },
  "publisher": {
    "@type": "Organization",
    "name": "Zoviant Technology",
    "logo": { "@type": "ImageObject", "url": "<?php echo esc_url( ZOVIANT_URI . '/assets/images/logo.png' ); ?>" }
  },
  "url": "<?php echo esc_url( get_permalink() ); ?>"
  <?php if ( has_post_thumbnail() ) : ?>, "image": "<?php echo esc_url( get_the_post_thumbnail_url( null, 'large' ) ); ?>"<?php endif; ?>
}
</script>

<?php endwhile; ?>
</div>

<style>
.article-hero { background: var(--color-dark); padding: 5rem 0 3rem; }
.article-meta { display: flex; align-items: center; gap: .75rem; font-size: .875rem; color: rgba(255,255,255,.5); margin-bottom: 1.25rem; }
.article-meta a { color: var(--color-orange); }
.article-title { font-size: clamp(1.75rem, 4vw, 3rem); font-weight: 800; color: #fff; letter-spacing: -0.025em; margin-bottom: 1rem; }
.article-desc { font-size: 1.125rem; color: rgba(255,255,255,.7); line-height: 1.7; margin-bottom: 1.5rem; }
.article-author { display: flex; align-items: center; gap: .625rem; font-size: .9375rem; font-weight: 600; color: rgba(255,255,255,.7); }
.author-avatar { width: 44px; height: 44px; border-radius: 50%; border: 2px solid var(--color-orange); }
.article-featured-img { margin: 0; }
.article-featured-img .container { padding: 0; max-width: 100%; }
.article-featured-img img { width: 100%; max-height: 520px; object-fit: cover; }
.article-layout { display: grid; grid-template-columns: 1fr 300px; gap: 4rem; padding-top: 3.5rem; padding-bottom: 4rem; }
.article-body { min-width: 0; font-size: 1.0625rem; line-height: 1.85; color: var(--color-body); }
.article-body h2, .article-body h3 { color: var(--color-dark); margin: 2rem 0 1rem; }
.article-body p { margin-bottom: 1.5rem; }
.article-body a { color: var(--color-orange); text-decoration: underline; }
.article-body ul, .article-body ol { padding-left: 1.5rem; margin-bottom: 1.5rem; li { margin-bottom: .5rem; } }
.article-body img { border-radius: var(--radius-md); margin: 2rem 0; }
.article-tags { display: flex; align-items: center; gap: .5rem; flex-wrap: wrap; font-size: .875rem; }
.article-tags .tag-label { font-weight: 600; color: var(--color-dark); }
.article-tags a { background: var(--color-bg-soft); border: 1px solid var(--color-border); color: var(--color-body); padding: .25rem .75rem; border-radius: var(--radius-full); transition: all var(--transition); }
.article-tags a:hover { background: var(--color-orange); border-color: var(--color-orange); color: #fff; }
@media (max-width: 768px) {
  .article-layout { grid-template-columns: 1fr; }
  .article-sidebar { display: none; }
}
</style>

<?php get_footer(); ?>
