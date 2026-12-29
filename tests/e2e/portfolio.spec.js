import { test, expect } from '@playwright/test'

test.describe('Portfolio regression suite', () => {
  test.beforeEach(async ({ page }) => {
    await page.route('**/formspree.io/**', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: true }),
      }),
    )
  })

  test('loads with zero console errors and valid heading hierarchy', async ({ page }) => {
    const errors = []
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text())
    })
    page.on('pageerror', (err) => errors.push(err.message))

    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')

    const levels = await page.evaluate(() =>
      Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6')).map((el) =>
        Number(el.tagName[1]),
      ),
    )

    expect(levels[0]).toBe(1)
    for (let i = 1; i < levels.length; i++) {
      expect(levels[i] - levels[i - 1]).toBeLessThanOrEqual(1)
    }
    expect(errors).toEqual([])
  })

  test('desktop project dividers render and Escape stays scoped to #projets', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')

    const firstDossier = page.locator('#dossier-lyon-ynov-campus')
    await expect(firstDossier).toBeVisible()

    // Non-last cards must keep vertical hairline divider; last card clears it
    const featuredBorders = await page
      .locator('.projects-strip.is-featured .project-plate')
      .evaluateAll((els) => els.map((el) => getComputedStyle(el).borderRightWidth))
    expect(featuredBorders).toEqual(['1px', '0px'])

    const secondaryBorders = await page
      .locator('.projects-strip.is-secondary .project-plate')
      .evaluateAll((els) => els.map((el) => getComputedStyle(el).borderRightWidth))
    expect(secondaryBorders).toEqual(['1px', '1px', '0px'])

    const secondaryBottom = await page
      .locator('.projects-strip.is-secondary')
      .evaluate((el) => getComputedStyle(el).borderBottomWidth)
    expect(secondaryBottom).toBe('1px')

    // Escape in #contact must NOT close dossier or steal focus
    const nameInput = page.locator('#contact-name')
    await nameInput.focus()
    await page.keyboard.press('Escape')
    await expect(firstDossier).toBeVisible()
    await expect(nameInput).toBeFocused()

    // Escape inside #projets closes dossier and restores trigger focus
    const trigger = page.locator('#trigger-lyon-ynov-campus')
    await trigger.focus()
    await page.keyboard.press('Escape')
    await expect(firstDossier).toHaveCount(0)
    await expect(trigger).toBeFocused()
  })

  test('desktop scroll-spy updates when scrolling down and back up', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')

    await page.locator('#competences').evaluate((el) => el.scrollIntoView({ block: 'start' }))
    await expect(page.locator('.desktop-nav a[href="#competences"]')).toHaveAttribute(
      'aria-current',
      'location',
    )

    await page.locator('#projets').evaluate((el) => el.scrollIntoView({ block: 'start' }))
    await expect(page.locator('.desktop-nav a[href="#projets"]')).toHaveAttribute(
      'aria-current',
      'location',
    )
  })

  test('mobile first-fold shows availability and inline dossier switches upward cleanly', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')

    await expect(page.locator('.brand')).toBeVisible()
    await expect(page.locator('.brand')).toContainText('Quentin')
    await expect(page.locator('.brand')).toContainText('Lucien-Reinette')

    const sealBox = await page.locator('.hero-availability').boundingBox()
    expect(sealBox).not.toBeNull()
    expect(sealBox.y + sealBox.height).toBeLessThan(844)

    // Open project 02 then switch upward to project 01 (guards ref-callback unmount race)
    await page.locator('#trigger-le-geai-editions').click()
    await expect(page.locator('#dossier-le-geai-editions')).toBeVisible()

    await page.locator('#trigger-lyon-ynov-campus').click()
    const dossier01 = page.locator('#dossier-lyon-ynov-campus')
    await expect(dossier01).toBeVisible()
    await expect(dossier01.locator('.dossier-title')).toBeFocused()

    const selectedBorderLeft = await page
      .locator('.project-plate.is-selected')
      .evaluate((el) => getComputedStyle(el).borderLeftWidth)
    expect(selectedBorderLeft).toBe('2px')

    // No consecutive duplicate headings on mobile
    const headings = await page.evaluate(() =>
      Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6')).map((el) => ({
        tag: el.tagName,
        text: el.textContent.trim(),
      })),
    )
    for (let i = 1; i < headings.length; i++) {
      expect(headings[i].tag === headings[i - 1].tag && headings[i].text === headings[i - 1].text).toBe(
        false,
      )
    }
  })

  test('mobile drawer sets inert on background + skip-link and restores focus on Escape', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')

    const toggle = page.locator('.menu-toggle')
    await toggle.click()
    await expect(page.locator('#mobile-nav')).toHaveClass(/is-open/)

    const drawerOverflowY = await page
      .locator('#mobile-nav')
      .evaluate((el) => getComputedStyle(el).overflowY)
    expect(drawerOverflowY).toBe('auto')

    const inertStateOpen = await page.evaluate(() => ({
      skip: document.querySelector('.skip-link')?.inert,
      main: document.querySelector('main')?.inert,
      footer: document.querySelector('footer')?.inert,
    }))
    expect(inertStateOpen).toEqual({ skip: true, main: true, footer: true })

    await page.keyboard.press('Escape')
    await expect(page.locator('#mobile-nav')).not.toHaveClass(/is-open/)
    await expect(toggle).toBeFocused()

    const inertStateClosed = await page.evaluate(() => ({
      skip: document.querySelector('.skip-link')?.inert,
      main: document.querySelector('main')?.inert,
      footer: document.querySelector('footer')?.inert,
      overflow: document.body.style.overflow,
    }))
    expect(inertStateClosed).toEqual({ skip: false, main: false, footer: false, overflow: '' })
  })

  test('contact form restores draft silently, validates, and clears banner on edit', async ({
    page,
  }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'onLine', { get: () => true, configurable: true })
    })
    await page.setViewportSize({ width: 1280, height: 900 })
    await page.goto('/')

    // Seed partial draft and reload: values should restore without premature errors
    await page.evaluate(() => {
      sessionStorage.setItem(
        'portfolio_contact_draft',
        JSON.stringify({ name: 'Camille', email: '', message: 'Bonjour' }),
      )
    })
    await page.reload()

    await expect(page.locator('#contact-name')).toHaveValue('Camille')
    await expect(page.locator('.field-error')).toHaveCount(0)

    // Invalid submit focuses first invalid field (#contact-email since name is filled)
    await page.locator('.contact-form button[type="submit"]').click()
    await expect(page.locator('#contact-email-error')).toBeVisible()
    await expect(page.locator('#contact-email')).toBeFocused()

    // Valid submit hits mocked 200 Formspree endpoint, clears inputs + draft, and editing clears banner
    await page.locator('#contact-email').fill('camille@entreprise.fr')
    await page.locator('#contact-message').fill('Bonjour, votre profil nous intéresse pour 2027.')
    await page.locator('.contact-form button[type="submit"]').click()
    await expect(page.locator('.form-banner.is-success')).toBeVisible()
    await expect(page.locator('#contact-name')).toHaveValue('')
    await expect(page.locator('#contact-email')).toHaveValue('')
    await expect(page.locator('#contact-message')).toHaveValue('')
    const draftAfterSuccess = await page.evaluate(() =>
      sessionStorage.getItem('portfolio_contact_draft'),
    )
    expect(draftAfterSuccess).toBeNull()

    await page.locator('#contact-name').fill('Camille Dupont')
    await expect(page.locator('.form-banner')).toHaveCount(0)
  })

  test('contact form handles 429 rate-limit error, preserves inputs, and clears banner on edit', async ({
    page,
  }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'onLine', { get: () => true, configurable: true })
    })
    await page.route('**/formspree.io/**', (route) =>
      route.fulfill({
        status: 429,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Too many requests' }),
      }),
    )

    await page.setViewportSize({ width: 1280, height: 900 })
    await page.goto('/')

    await page.locator('#contact-name').fill('Camille')
    await page.locator('#contact-email').fill('camille@entreprise.fr')
    await page.locator('#contact-message').fill('Bonjour, votre profil nous intéresse pour 2027.')
    await page.locator('.contact-form button[type="submit"]').click()

    await expect(page.locator('.form-banner.is-error')).toContainText('Trop de tentatives')
    await expect(page.locator('#contact-name')).toHaveValue('Camille')
    await expect(page.locator('#contact-email')).toHaveValue('camille@entreprise.fr')
    await expect(page.locator('#contact-message')).toHaveValue(
      'Bonjour, votre profil nous intéresse pour 2027.',
    )

    await page.locator('#contact-name').fill('Camille Dupont')
    await expect(page.locator('.form-banner')).toHaveCount(0)
  })

  test('theme toggle switches to dark mode and persists across reload', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 })
    await page.goto('/')

    await page.locator('.theme-toggle').click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')

    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  })

  test('no horizontal overflow and 44px touch targets across mobile, tablet, and desktop', async ({
    page,
  }) => {
    for (const viewport of [
      { width: 375, height: 812 },
      { width: 960, height: 900 },
      { width: 1440, height: 900 },
    ]) {
      await page.setViewportSize(viewport)
      await page.goto('/')

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      )
      expect(overflow, `Horizontal overflow at ${viewport.width}px`).toBe(false)

      const smallTargets = await page.evaluate(() => {
        const selector =
          '.btn-primary, .btn-secondary, .theme-toggle, .menu-toggle, .nav-link, .external-link, .footer-link, .direct-email-link, .brand'
        return Array.from(document.querySelectorAll(selector))
          .filter((el) => {
            const rect = el.getBoundingClientRect()
            return rect.width > 0 && rect.height > 0
          })
          .filter((el) => el.getBoundingClientRect().height < 44)
          .map((el) => `${el.className}: ${el.getBoundingClientRect().height}px`)
      })
      expect(smallTargets, `Undersized targets at ${viewport.width}px`).toEqual([])
    }
  })

  test('all external links enforce security attributes and new-tab SR cues', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')

    // Open a project with GitHub repos so dossier external links are also verified
    await page.locator('#trigger-project-manager').click()
    await expect(page.locator('#dossier-project-manager')).toBeVisible()

    const linkAudit = await page.locator('a[target="_blank"]').evaluateAll((links) =>
      links.map((a) => ({
        href: a.getAttribute('href') || '',
        rel: a.getAttribute('rel') || '',
        text: a.textContent || '',
      })),
    )

    expect(linkAudit.length).toBeGreaterThan(0)
    for (const link of linkAudit) {
      const isSafe =
        link.href.startsWith('https://') ||
        (link.href.startsWith('/') && !link.href.startsWith('//'))
      expect(isSafe, `Unsafe target="_blank" href: ${link.href}`).toBe(true)
      expect(link.rel).toContain('noopener')
      expect(link.rel).toContain('noreferrer')
      expect(link.text).toContain('nouvel onglet')
    }
  })

  test('availability seal hands off cleanly between tablet (<1220px) and desktop (>=1220px)', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 960, height: 900 })
    await page.goto('/')
    await expect(page.locator('.hero-availability')).toBeVisible()
    await expect(page.locator('.site-header .availability-seal')).toBeHidden()

    await page.setViewportSize({ width: 1280, height: 900 })
    await expect(page.locator('.hero-availability')).toBeHidden()
    await expect(page.locator('.site-header .availability-seal')).toBeVisible()
  })

  test('dark mode print resets ink and background tokens for legible PDF export', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 })
    await page.goto('/')
    await page.locator('.theme-toggle').click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')

    await page.emulateMedia({ media: 'print' })
    const printTokens = await page.evaluate(() => {
      const style = getComputedStyle(document.documentElement)
      return {
        bg: style.getPropertyValue('--color-bg').trim(),
        ink: style.getPropertyValue('--color-ink').trim(),
      }
    })
    expect(printTokens).toEqual({ bg: '#ffffff', ink: '#16181a' })
  })

  test('prefers-reduced-motion collapses duration tokens and disables smooth scrolling', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.setViewportSize({ width: 1280, height: 900 })
    await page.goto('/')

    const motion = await page.evaluate(() => {
      const rootStyle = getComputedStyle(document.documentElement)
      return {
        fast: rootStyle.getPropertyValue('--duration-fast').trim(),
        base: rootStyle.getPropertyValue('--duration-base').trim(),
        scrollBehavior: rootStyle.scrollBehavior,
      }
    })
    expect(motion).toEqual({ fast: '0ms', base: '0ms', scrollBehavior: 'auto' })
  })

  test('contact form handles offline state, raw char counter states, and keeps honeypot hidden', async ({
    page,
    context,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 })
    await page.goto('/')

    const honeypot = page.locator('input[name="_gotcha"]')
    await expect(honeypot).toHaveAttribute('aria-hidden', 'true')
    await expect(honeypot).toHaveAttribute('tabindex', '-1')

    const message = page.locator('#contact-message')
    const counter = page.locator('#contact-message-count')

    await message.fill('   abcde   ')
    await expect(counter).toContainText('11 / 2000')
    await expect(counter).not.toHaveClass(/is-ready/)

    await message.fill('Bonjour, nous cherchons un alternant pour 2027.')
    await expect(counter).toHaveClass(/is-ready/)

    await page.locator('#contact-name').fill('Camille')
    await page.locator('#contact-email').fill('camille@entreprise.fr')

    await context.setOffline(true)
    await page.locator('.contact-form button[type="submit"]').click()
    await expect(page.locator('.form-banner.is-error')).toContainText('connexion Internet')
    await expect(page.locator('.form-banner.is-error a[href*="linkedin"]')).toBeVisible()
    await expect(page.locator('#contact-name')).toHaveValue('Camille')
    await context.setOffline(false)
  })

  test('mobile drawer nav click hands focus to target section', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')

    await page.locator('.menu-toggle').click()
    await expect(page.locator('#mobile-nav')).toHaveClass(/is-open/)

    await page.locator('#mobile-nav a[href="#contact"]').click()
    await expect(page.locator('#mobile-nav')).not.toHaveClass(/is-open/)
    await expect(page.locator('#contact')).toBeFocused()
  })

  test('clicking brand while mobile drawer is open closes drawer and unlocks scroll', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')

    await page.locator('.menu-toggle').click()
    await expect(page.locator('#mobile-nav')).toHaveClass(/is-open/)
    expect(await page.evaluate(() => document.body.style.overflow)).toBe('hidden')

    await page.locator('.brand').click()
    await expect(page.locator('#mobile-nav')).not.toHaveClass(/is-open/)
    expect(await page.evaluate(() => document.body.style.overflow)).toBe('')
  })

  test('corrupted localStorage theme recovers to valid light or dark value', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 })
    await page.goto('/')

    await page.evaluate(() => {
      localStorage.setItem('theme', 'invalid')
    })
    await page.reload()

    const theme = await page.locator('html').getAttribute('data-theme')
    expect(['light', 'dark']).toContain(theme)
    await expect(page.locator('.theme-toggle')).toHaveAttribute(
      'aria-pressed',
      theme === 'dark' ? 'true' : 'false',
    )
  })

  test('bottom-of-page scroll-spy keeps #contact active and recovers when scrolling up', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 1100 })
    await page.goto('/')

    await page.evaluate(() => {
      window.scrollTo(0, document.documentElement.scrollHeight)
    })

    const contactNav = page.locator('.desktop-nav a[href="#contact"]')
    await expect(contactNav).toHaveAttribute('aria-current', 'location')

    // Wait two animation frames to verify stability without an arbitrary timeout
    await page.evaluate(
      () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
    )
    await expect(contactNav).toHaveAttribute('aria-current', 'location')

    // Scrolling back up to #a-propos must immediately switch active nav from #contact to #a-propos
    await page.locator('#a-propos').evaluate((el) => el.scrollIntoView({ block: 'start' }))
    await page.evaluate(
      () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
    )
    await expect(page.locator('.desktop-nav a[href="#a-propos"]')).toHaveAttribute(
      'aria-current',
      'location',
    )
    await expect(contactNav).not.toHaveAttribute('aria-current', 'location')
  })

  test('SEO metadata, canonical, OG tags, and JSON-LD structured data are valid', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 })
    await page.goto('/')

    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://quentin.lreinette.fr/',
    )
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      'https://quentin.lreinette.fr/og-image.png',
    )

    const description = await page.locator('meta[name="description"]').getAttribute('content')
    expect(description).toBeTruthy()
    expect(description.length).toBeLessThanOrEqual(155)

    const jsonLdRaw = await page.locator('script[type="application/ld+json"]').textContent()
    const jsonLd = JSON.parse(jsonLdRaw || '{}')
    expect(jsonLd['@type']).toBe('ProfilePage')
    expect(jsonLd.mainEntity?.['@type']).toBe('Person')
    expect(jsonLd.mainEntity?.name).toBe('Quentin Lucien-Reinette')
  })
})
