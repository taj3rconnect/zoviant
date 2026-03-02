<?php
/**
 * Front Page Template
 * Homepage for Zoviant Technology
 *
 * @package Zoviant
 */
get_header();
?>

<!-- ════════ HERO ════════ -->
<section class="hero" aria-label="Hero" itemscope itemtype="https://schema.org/WebPageElement">
	<div class="hero-bg-grid" aria-hidden="true"></div>
	<div class="hero-orb hero-orb--1" aria-hidden="true"></div>
	<div class="hero-orb hero-orb--2" aria-hidden="true"></div>

	<div class="container hero-inner">
		<div class="hero-content">
			<span class="hero-eyebrow">Integrated Digital &amp; Creative Agency</span>
			<h1 class="hero-heading" itemprop="headline">
				We Build Digital<br>
				<span class="gradient-text">Experiences</span> That<br>
				Drive Real Growth
			</h1>
			<p class="hero-subtext" itemprop="description">
				From concept to launch — we deliver world-class web design, development, SEO, and mobile solutions that connect brands with their audiences.
			</p>
			<div class="hero-actions">
				<a href="<?php echo esc_url( home_url( '/contact/' ) ); ?>" class="btn btn-primary btn-lg">Start Your Project</a>
				<a href="<?php echo esc_url( home_url( '/work/' ) ); ?>" class="btn btn-ghost btn-lg">View Our Work</a>
			</div>
			<div class="hero-trust">
				<span class="trust-item">
					<svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
					10+ Years Experience
				</span>
				<span class="trust-item">
					<svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
					200+ Happy Clients
				</span>
				<span class="trust-item">
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
					500+ Projects Delivered
				</span>
			</div>
		</div>
		<div class="hero-visual" aria-hidden="true">
			<div class="hero-card hero-card--main">
				<div class="hc-dot hc-dot--green"></div>
				<div class="hc-label">Live Project Dashboard</div>
				<div class="hc-metric"><span>98%</span> Client Satisfaction</div>
				<div class="hc-bar"><div class="hc-bar-fill" style="width:98%"></div></div>
				<div class="hc-metric"><span>3.2×</span> Avg. ROI Increase</div>
				<div class="hc-bar"><div class="hc-bar-fill" style="width:75%"></div></div>
			</div>
			<div class="hero-card hero-card--badge hero-card--tl">
				<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="24" height="24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
				<span>Fast Delivery</span>
			</div>
			<div class="hero-card hero-card--badge hero-card--br">
				<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="24" height="24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
				<span>On-Time, Always</span>
			</div>
		</div>
	</div>

	<div class="hero-wave" aria-hidden="true">
		<svg viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none"><path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="var(--color-bg)"/></svg>
	</div>
</section><!-- .hero -->


<!-- ════════ CLIENTS / LOGOS ════════ -->
<section class="section-clients" aria-label="Trusted By">
	<div class="container">
		<p class="clients-label">Trusted by businesses worldwide</p>
		<div class="clients-track" role="list">
			<?php
			$clients = [ 'Rochester Global', 'TechNova', 'BrightPath', 'SkyWorks', 'DataFuse', 'NexGen Solutions', 'ArcLight', 'CloudBase' ];
			foreach ( $clients as $client ) :
			?>
			<div class="client-logo" role="listitem"><?php echo esc_html( $client ); ?></div>
			<?php endforeach; ?>
		</div>
	</div>
</section>


<!-- ════════ SERVICES ════════ -->
<section class="section section-services" id="services" aria-labelledby="services-heading" itemscope itemtype="https://schema.org/Service">
	<div class="container">
		<header class="section-header">
			<span class="section-eyebrow">What We Do</span>
			<h2 id="services-heading" class="section-title">Full-Spectrum Digital Services</h2>
			<p class="section-subtitle">Everything your brand needs to win online — under one roof.</p>
		</header>

		<div class="services-grid">

			<article class="service-card" itemscope itemtype="https://schema.org/Service">
				<div class="service-icon service-icon--orange">
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="28" height="28"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
				</div>
				<h3 class="service-title" itemprop="name">Web Design &amp; Development</h3>
				<p class="service-desc" itemprop="description">Pixel-perfect, performance-first websites built on WordPress, custom PHP, React, and more — designed to convert visitors into customers.</p>
				<a href="<?php echo esc_url( home_url( '/expertise/web-design/' ) ); ?>" class="service-link" aria-label="Learn more about Web Design & Development">
					Learn more <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
				</a>
			</article>

			<article class="service-card" itemscope itemtype="https://schema.org/Service">
				<div class="service-icon service-icon--blue">
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="28" height="28"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg>
				</div>
				<h3 class="service-title" itemprop="name">E-Commerce Solutions</h3>
				<p class="service-desc" itemprop="description">Scalable online stores on WooCommerce and Magento — built for conversion with seamless checkout, payment gateways, and inventory management.</p>
				<a href="<?php echo esc_url( home_url( '/expertise/ecommerce/' ) ); ?>" class="service-link" aria-label="Learn more about E-Commerce Solutions">
					Learn more <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
				</a>
			</article>

			<article class="service-card" itemscope itemtype="https://schema.org/Service">
				<div class="service-icon service-icon--orange">
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="28" height="28"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
				</div>
				<h3 class="service-title" itemprop="name">Mobile App Development</h3>
				<p class="service-desc" itemprop="description">Native iOS and Android apps — and cross-platform solutions using React Native — that deliver smooth, intuitive user experiences.</p>
				<a href="<?php echo esc_url( home_url( '/expertise/applications/' ) ); ?>" class="service-link" aria-label="Learn more about Mobile App Development">
					Learn more <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
				</a>
			</article>

			<article class="service-card" itemscope itemtype="https://schema.org/Service">
				<div class="service-icon service-icon--blue">
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="28" height="28"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
				</div>
				<h3 class="service-title" itemprop="name">Search Engine Optimization</h3>
				<p class="service-desc" itemprop="description">Data-driven SEO strategies — technical audits, content optimization, link building — that rank your business at the top of Google and AI search.</p>
				<a href="<?php echo esc_url( home_url( '/expertise/seo/' ) ); ?>" class="service-link" aria-label="Learn more about SEO">
					Learn more <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
				</a>
			</article>

			<article class="service-card" itemscope itemtype="https://schema.org/Service">
				<div class="service-icon service-icon--orange">
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="28" height="28"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
				</div>
				<h3 class="service-title" itemprop="name">Social Media Marketing</h3>
				<p class="service-desc" itemprop="description">Strategic social campaigns across Instagram, LinkedIn, Facebook, and more — building brand authority and driving qualified traffic.</p>
				<a href="<?php echo esc_url( home_url( '/expertise/social-media/' ) ); ?>" class="service-link" aria-label="Learn more about Social Media Marketing">
					Learn more <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
				</a>
			</article>

			<article class="service-card" itemscope itemtype="https://schema.org/Service">
				<div class="service-icon service-icon--blue">
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="28" height="28"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
				</div>
				<h3 class="service-title" itemprop="name">Content Management Systems</h3>
				<p class="service-desc" itemprop="description">Custom WordPress, Drupal, and Joomla implementations — empowering your team to manage content independently with zero technical expertise.</p>
				<a href="<?php echo esc_url( home_url( '/expertise/cms/' ) ); ?>" class="service-link" aria-label="Learn more about CMS solutions">
					Learn more <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
				</a>
			</article>

		</div><!-- .services-grid -->

		<div class="section-cta">
			<a href="<?php echo esc_url( home_url( '/expertise/' ) ); ?>" class="btn btn-outline">Explore All Expertise</a>
		</div>
	</div>
</section><!-- .section-services -->


<!-- ════════ ABOUT / WHY US ════════ -->
<section class="section section-about" id="about" aria-labelledby="about-heading">
	<div class="container">
		<div class="about-grid">

			<div class="about-visual" aria-hidden="true">
				<div class="about-img-wrap">
					<?php if ( has_post_thumbnail() ) : the_post_thumbnail( 'zoviant-hero', [ 'class' => 'about-img', 'loading' => 'lazy' ] );
					else : ?>
					<div class="about-img-placeholder">
						<div class="about-stat-card">
							<strong>10+</strong>
							<span>Years in Business</span>
						</div>
						<div class="about-stat-card">
							<strong>200+</strong>
							<span>Clients Served</span>
						</div>
						<div class="about-stat-card">
							<strong>500+</strong>
							<span>Projects Completed</span>
						</div>
						<div class="about-stat-card">
							<strong>15+</strong>
							<span>Team Members</span>
						</div>
					</div>
					<?php endif; ?>
				</div>
			</div>

			<div class="about-content">
				<span class="section-eyebrow">Why Zoviant</span>
				<h2 id="about-heading" class="section-title">Your Growth Is Our Mission</h2>
				<p class="about-text">
					Zoviant Technology is an integrated digital &amp; creative agency helping businesses of all sizes build powerful online presences. We combine strategic thinking, creative excellence, and technical expertise to deliver measurable results.
				</p>

				<ul class="about-features" role="list">
					<li class="about-feature">
						<div class="af-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><polyline points="20 6 9 17 4 12"/></svg></div>
						<div>
							<strong>Strategy-First Approach</strong>
							<p>Every project starts with deep research, competitive analysis, and a clear roadmap aligned to your business goals.</p>
						</div>
					</li>
					<li class="about-feature">
						<div class="af-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><polyline points="20 6 9 17 4 12"/></svg></div>
						<div>
							<strong>Full-Service Expertise</strong>
							<p>Design, development, marketing, and ongoing support — everything in one place, perfectly coordinated.</p>
						</div>
					</li>
					<li class="about-feature">
						<div class="af-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><polyline points="20 6 9 17 4 12"/></svg></div>
						<div>
							<strong>Transparent Communication</strong>
							<p>Regular updates, clear timelines, and a dedicated point of contact throughout your project lifecycle.</p>
						</div>
					</li>
					<li class="about-feature">
						<div class="af-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><polyline points="20 6 9 17 4 12"/></svg></div>
						<div>
							<strong>Results You Can Measure</strong>
							<p>We set clear KPIs and deliver analytics-backed reporting so you always know the ROI of your digital investment.</p>
						</div>
					</li>
				</ul>

				<a href="<?php echo esc_url( home_url( '/about/' ) ); ?>" class="btn btn-primary">Meet the Team</a>
			</div>

		</div>
	</div>
</section><!-- .section-about -->


<!-- ════════ PROCESS ════════ -->
<section class="section section-process" id="process" aria-labelledby="process-heading">
	<div class="container">
		<header class="section-header">
			<span class="section-eyebrow">How We Work</span>
			<h2 id="process-heading" class="section-title">Our Proven 4-Step Process</h2>
			<p class="section-subtitle">A collaborative, agile framework that delivers on time and on budget.</p>
		</header>

		<div class="process-steps" itemscope itemtype="https://schema.org/HowTo">
			<div class="process-step" itemscope itemprop="step" itemtype="https://schema.org/HowToStep">
				<div class="step-number" aria-hidden="true">01</div>
				<div class="step-icon">
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="28" height="28"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
				</div>
				<h3 class="step-title" itemprop="name">Discover</h3>
				<p class="step-desc" itemprop="text">We deep-dive into your business, audience, and competitive landscape to define goals, KPIs, and project scope.</p>
			</div>
			<div class="process-connector" aria-hidden="true"></div>
			<div class="process-step" itemscope itemprop="step" itemtype="https://schema.org/HowToStep">
				<div class="step-number" aria-hidden="true">02</div>
				<div class="step-icon">
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="28" height="28"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
				</div>
				<h3 class="step-title" itemprop="name">Design</h3>
				<p class="step-desc" itemprop="text">Our designers craft wireframes, prototypes, and high-fidelity mockups — iterated with your feedback until perfect.</p>
			</div>
			<div class="process-connector" aria-hidden="true"></div>
			<div class="process-step" itemscope itemprop="step" itemtype="https://schema.org/HowToStep">
				<div class="step-number" aria-hidden="true">03</div>
				<div class="step-icon">
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="28" height="28"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
				</div>
				<h3 class="step-title" itemprop="name">Develop</h3>
				<p class="step-desc" itemprop="text">Clean, scalable code built with best practices — agile sprints with continuous testing, QA, and your team's sign-off at each milestone.</p>
			</div>
			<div class="process-connector" aria-hidden="true"></div>
			<div class="process-step" itemscope itemprop="step" itemtype="https://schema.org/HowToStep">
				<div class="step-number" aria-hidden="true">04</div>
				<div class="step-icon">
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="28" height="28"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
				</div>
				<h3 class="step-title" itemprop="name">Launch &amp; Grow</h3>
				<p class="step-desc" itemprop="text">Smooth deployment, performance optimization, and ongoing support — with analytics reporting to keep your growth on track.</p>
			</div>
		</div>

		<div class="section-cta">
			<a href="<?php echo esc_url( home_url( '/process/' ) ); ?>" class="btn btn-outline">See Full Process</a>
		</div>
	</div>
</section><!-- .section-process -->


<!-- ════════ PORTFOLIO PREVIEW ════════ -->
<section class="section section-portfolio" id="work" aria-labelledby="portfolio-heading">
	<div class="container">
		<header class="section-header">
			<span class="section-eyebrow">Our Work</span>
			<h2 id="portfolio-heading" class="section-title">Recent Projects</h2>
			<p class="section-subtitle">A selection of work we're proud of — spanning industries and platforms.</p>
		</header>

		<div class="portfolio-grid">
			<?php
			$portfolio = new WP_Query( [
				'post_type'      => 'portfolio',
				'posts_per_page' => 6,
				'orderby'        => 'date',
				'order'          => 'DESC',
			] );
			if ( $portfolio->have_posts() ) :
				while ( $portfolio->have_posts() ) : $portfolio->the_post();
			?>
			<article class="portfolio-card" itemscope itemtype="https://schema.org/CreativeWork">
				<a href="<?php the_permalink(); ?>" class="portfolio-card-link" itemprop="url">
					<div class="portfolio-thumb">
						<?php if ( has_post_thumbnail() ) : the_post_thumbnail( 'zoviant-card', [ 'itemprop' => 'image', 'loading' => 'lazy' ] ); endif; ?>
						<div class="portfolio-overlay">
							<span class="portfolio-view">View Project</span>
						</div>
					</div>
					<div class="portfolio-info">
						<h3 class="portfolio-title" itemprop="name"><?php the_title(); ?></h3>
						<p class="portfolio-excerpt"><?php the_excerpt(); ?></p>
					</div>
				</a>
			</article>
			<?php
				endwhile;
				wp_reset_postdata();
			else :
			?>
			<!-- Placeholder cards when no portfolio posts exist -->
			<?php
				$placeholders = [
					[ 'title' => 'Rochester Global Ltd.', 'cat' => 'Web Design' ],
					[ 'title' => 'E-Commerce Platform', 'cat' => 'WooCommerce' ],
					[ 'title' => 'Mobile Banking App', 'cat' => 'iOS / Android' ],
					[ 'title' => 'SaaS Dashboard', 'cat' => 'React / Node.js' ],
					[ 'title' => 'Corporate Identity', 'cat' => 'Branding' ],
					[ 'title' => 'SEO Campaign', 'cat' => 'Digital Marketing' ],
				];
				foreach ( $placeholders as $p ) :
			?>
			<article class="portfolio-card portfolio-card--placeholder">
				<div class="portfolio-thumb">
					<div class="portfolio-placeholder-img"></div>
					<div class="portfolio-overlay"><span class="portfolio-view">View Project</span></div>
				</div>
				<div class="portfolio-info">
					<h3 class="portfolio-title"><?php echo esc_html( $p['title'] ); ?></h3>
					<p class="portfolio-excerpt"><?php echo esc_html( $p['cat'] ); ?></p>
				</div>
			</article>
			<?php endforeach; ?>
			<?php endif; ?>
		</div>

		<div class="section-cta">
			<a href="<?php echo esc_url( home_url( '/work/' ) ); ?>" class="btn btn-primary">View All Projects</a>
		</div>
	</div>
</section><!-- .section-portfolio -->


<!-- ════════ TESTIMONIALS ════════ -->
<section class="section section-testimonials" id="testimonials" aria-labelledby="testimonials-heading">
	<div class="container">
		<header class="section-header section-header--light">
			<span class="section-eyebrow">Client Stories</span>
			<h2 id="testimonials-heading" class="section-title">What Our Clients Say</h2>
		</header>

		<div class="testimonials-grid" itemscope itemtype="https://schema.org/Review">
			<?php
			$testimonials = new WP_Query( [
				'post_type'      => 'testimonial',
				'posts_per_page' => 3,
			] );
			if ( $testimonials->have_posts() ) :
				while ( $testimonials->have_posts() ) : $testimonials->the_post();
				$author = get_post_meta( get_the_ID(), '_testimonial_author', true );
				$role   = get_post_meta( get_the_ID(), '_testimonial_role', true );
				$rating = (int) get_post_meta( get_the_ID(), '_testimonial_rating', true ) ?: 5;
			?>
			<blockquote class="testimonial-card" itemscope itemtype="https://schema.org/Review">
				<div class="tc-stars" aria-label="<?php echo esc_attr( $rating ); ?> out of 5 stars">
					<?php for ( $i = 0; $i < $rating; $i++ ) : ?>
					<svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
					<?php endfor; ?>
				</div>
				<p class="tc-text" itemprop="reviewBody">&ldquo;<?php the_content(); ?>&rdquo;</p>
				<footer class="tc-author">
					<?php if ( has_post_thumbnail() ) : the_post_thumbnail( 'thumbnail', [ 'class' => 'tc-avatar', 'loading' => 'lazy' ] ); endif; ?>
					<div>
						<cite class="tc-name" itemprop="author"><?php echo esc_html( $author ?: get_the_title() ); ?></cite>
						<?php if ( $role ) : ?><span class="tc-role"><?php echo esc_html( $role ); ?></span><?php endif; ?>
					</div>
				</footer>
			</blockquote>
			<?php
				endwhile;
				wp_reset_postdata();
			else :
				$sample = [
					[ 'q' => 'Zoviant completely transformed our online presence. Our organic traffic grew 340% in 6 months and conversions tripled.', 'n' => 'Sarah Mitchell', 'r' => 'CEO, TechNova Inc.' ],
					[ 'q' => 'The team delivered our e-commerce platform ahead of schedule, and the UX is flawless. Sales are up 180% year-over-year.', 'n' => 'James Okafor', 'r' => 'Founder, BrightPath Store' ],
					[ 'q' => 'Professional, responsive, and truly experts at what they do. Our new mobile app has a 4.9-star rating on both stores.', 'n' => 'Priya Sharma', 'r' => 'CTO, DataFuse' ],
				];
				foreach ( $sample as $t ) :
			?>
			<blockquote class="testimonial-card">
				<div class="tc-stars" aria-label="5 out of 5 stars">
					<?php for ( $i = 0; $i < 5; $i++ ) : ?><svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg><?php endfor; ?>
				</div>
				<p class="tc-text">&ldquo;<?php echo esc_html( $t['q'] ); ?>&rdquo;</p>
				<footer class="tc-author">
					<div class="tc-avatar-placeholder" aria-hidden="true"></div>
					<div>
						<cite class="tc-name"><?php echo esc_html( $t['n'] ); ?></cite>
						<span class="tc-role"><?php echo esc_html( $t['r'] ); ?></span>
					</div>
				</footer>
			</blockquote>
			<?php endforeach; endif; ?>
		</div>
	</div>
</section><!-- .section-testimonials -->


<!-- ════════ FAQ (AEO — Answer Engine Optimization) ════════ -->
<section class="section section-faq" id="faq" aria-labelledby="faq-heading" itemscope itemtype="https://schema.org/FAQPage">
	<div class="container">
		<header class="section-header">
			<span class="section-eyebrow">FAQ</span>
			<h2 id="faq-heading" class="section-title">Frequently Asked Questions</h2>
			<p class="section-subtitle">Quick answers about working with Zoviant Technology.</p>
		</header>

		<div class="faq-grid">
			<?php
			$faqs = [
				[
					'q' => 'What services does Zoviant Technology offer?',
					'a' => 'Zoviant Technology offers web design & development, e-commerce solutions, mobile app development (iOS & Android), SEO, social media marketing, and content management system implementation (WordPress, Drupal, Joomla, Magento).',
				],
				[
					'q' => 'How long does a typical website project take?',
					'a' => 'A standard website typically takes 4–8 weeks from kickoff to launch. E-commerce platforms and custom web applications may take 8–16 weeks depending on complexity and scope.',
				],
				[
					'q' => 'Do you work with clients worldwide?',
					'a' => 'Yes. Zoviant Technology works with clients globally. Our team collaborates across time zones using agile project management tools, ensuring clear communication and timely delivery regardless of location.',
				],
				[
					'q' => 'What CMS platforms do you specialise in?',
					'a' => 'We specialize in WordPress, Joomla, Drupal, and Magento. We also build custom PHP CMS solutions and headless CMS architectures for enterprise clients.',
				],
				[
					'q' => 'How do you approach SEO for websites you build?',
					'a' => 'SEO is built into every project from day one — semantic HTML structure, Core Web Vitals optimization, schema markup, meta tags, canonical URLs, XML sitemaps, and mobile-first design. We also offer ongoing SEO retainer packages.',
				],
				[
					'q' => 'How can I get a quote for my project?',
					'a' => 'Contact us via email at info@zoviant.com or call +91 989 900 7860. You can also fill in our project enquiry form and we\'ll get back to you within 1 business day with a detailed proposal.',
				],
			];
			foreach ( $faqs as $faq ) :
			?>
			<details class="faq-item" itemscope itemprop="mainEntity" itemtype="https://schema.org/Question">
				<summary class="faq-question" itemprop="name"><?php echo esc_html( $faq['q'] ); ?></summary>
				<div class="faq-answer" itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer">
					<p itemprop="text"><?php echo esc_html( $faq['a'] ); ?></p>
				</div>
			</details>
			<?php endforeach; ?>
		</div>
	</div>
</section><!-- .section-faq -->


<!-- ════════ CTA BANNER ════════ -->
<section class="section-cta-banner" aria-labelledby="cta-heading">
	<div class="cta-banner-bg" aria-hidden="true"></div>
	<div class="container cta-banner-inner">
		<div class="cta-banner-content">
			<h2 id="cta-heading" class="cta-banner-title">Ready to Build Something Great?</h2>
			<p class="cta-banner-text">Tell us about your project and let's create a digital experience your users will love.</p>
			<div class="cta-banner-actions">
				<a href="<?php echo esc_url( home_url( '/contact/' ) ); ?>" class="btn btn-white btn-lg">Get a Free Quote</a>
				<a href="tel:+919899007860" class="btn btn-ghost-white btn-lg">
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.1 1.18 2 2 0 012.11 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.09a16 16 0 006 6l.46-.46a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
					Call Us Now
				</a>
			</div>
		</div>
	</div>
</section><!-- .section-cta-banner -->

<?php get_footer(); ?>
