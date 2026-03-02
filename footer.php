</main><!-- #main-content -->

<!-- ════════ FOOTER ════════ -->
<footer id="site-footer" class="site-footer" role="contentinfo" itemscope itemtype="https://schema.org/WPFooter">

	<div class="footer-top">
		<div class="container">
			<div class="footer-grid">

				<!-- Brand Column -->
				<div class="footer-brand">
					<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="footer-logo" aria-label="<?php bloginfo( 'name' ); ?>">
						<?php if ( has_custom_logo() ) : the_custom_logo(); else : ?>
							<span class="footer-logo-text"><?php bloginfo( 'name' ); ?></span>
						<?php endif; ?>
					</a>
					<p class="footer-tagline"><?php bloginfo( 'description' ); ?></p>
					<p class="footer-about">We craft digital experiences that drive measurable growth — from strategy and design to development and marketing.</p>

					<!-- Social Links -->
					<div class="footer-social" aria-label="Social Media Links">
						<a href="https://www.linkedin.com/company/zoviant" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" class="social-link">
							<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
						</a>
						<a href="https://twitter.com/zoviant" target="_blank" rel="noopener noreferrer" aria-label="Twitter / X" class="social-link">
							<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
						</a>
						<a href="https://www.facebook.com/zoviant" target="_blank" rel="noopener noreferrer" aria-label="Facebook" class="social-link">
							<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
						</a>
						<a href="https://www.instagram.com/zoviant" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="social-link">
							<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
						</a>
					</div>
				</div>

				<!-- Services Column -->
				<div class="footer-col">
					<h3 class="footer-heading">Services</h3>
					<ul class="footer-links" itemscope itemtype="https://schema.org/ItemList">
						<li itemprop="itemListElement"><a href="<?php echo esc_url( home_url( '/expertise/web-design/' ) ); ?>">Web Design &amp; Development</a></li>
						<li itemprop="itemListElement"><a href="<?php echo esc_url( home_url( '/expertise/ecommerce/' ) ); ?>">E-Commerce Solutions</a></li>
						<li itemprop="itemListElement"><a href="<?php echo esc_url( home_url( '/expertise/applications/' ) ); ?>">Mobile Applications</a></li>
						<li itemprop="itemListElement"><a href="<?php echo esc_url( home_url( '/expertise/seo/' ) ); ?>">SEO &amp; Digital Marketing</a></li>
						<li itemprop="itemListElement"><a href="<?php echo esc_url( home_url( '/expertise/social-media/' ) ); ?>">Social Media Marketing</a></li>
						<li itemprop="itemListElement"><a href="<?php echo esc_url( home_url( '/expertise/cms/' ) ); ?>">Content Management</a></li>
					</ul>
				</div>

				<!-- Company Column -->
				<div class="footer-col">
					<h3 class="footer-heading">Company</h3>
					<ul class="footer-links">
						<li><a href="<?php echo esc_url( home_url( '/about/' ) ); ?>">About Us</a></li>
						<li><a href="<?php echo esc_url( home_url( '/work/' ) ); ?>">Our Work</a></li>
						<li><a href="<?php echo esc_url( home_url( '/process/' ) ); ?>">Our Process</a></li>
						<li><a href="<?php echo esc_url( home_url( '/blog/' ) ); ?>">Blog</a></li>
						<li><a href="<?php echo esc_url( home_url( '/careers/' ) ); ?>">Careers</a></li>
						<li><a href="<?php echo esc_url( home_url( '/contact/' ) ); ?>">Contact</a></li>
					</ul>
				</div>

				<!-- Contact Column -->
				<div class="footer-col">
					<h3 class="footer-heading">Get in Touch</h3>
					<address class="footer-contact" itemscope itemtype="https://schema.org/PostalAddress">
						<p>
							<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.1 1.18 2 2 0 012.11 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.09a16 16 0 006 6l.46-.46a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
							<a href="tel:+919899007860" itemprop="telephone">+91 989 900 7860</a>
						</p>
						<p>
							<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
							<a href="mailto:info@zoviant.com" itemprop="email">info@zoviant.com</a>
						</p>
					</address>
					<a href="<?php echo esc_url( home_url( '/contact/' ) ); ?>" class="btn btn-primary footer-cta">Start a Project</a>
				</div>

			</div><!-- .footer-grid -->
		</div><!-- .container -->
	</div><!-- .footer-top -->

	<div class="footer-bottom">
		<div class="container">
			<p class="copyright">
				&copy; <?php echo esc_html( gmdate( 'Y' ) ); ?>
				<a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php bloginfo( 'name' ); ?></a>.
				<?php esc_html_e( 'All rights reserved.', 'zoviant' ); ?>
			</p>
			<nav class="footer-legal" aria-label="Legal">
				<a href="<?php echo esc_url( home_url( '/privacy-policy/' ) ); ?>">Privacy Policy</a>
				<a href="<?php echo esc_url( home_url( '/terms/' ) ); ?>">Terms of Service</a>
				<a href="<?php echo esc_url( home_url( '/sitemap.xml' ) ); ?>">Sitemap</a>
			</nav>
		</div>
	</div><!-- .footer-bottom -->

</footer><!-- #site-footer -->

<?php wp_footer(); ?>
</body>
</html>
