<script setup>
import AppIcon from "@/components/ui/AppIcon.vue";
import PageHeader from "../../ui/PageHeader.vue";
import SurfaceCard from "../../ui/SurfaceCard.vue";
</script>

<template>
  <div class="about">
    <PageHeader
      as="h3"
      icon="heart"
      title="About Mehrak"
      subtitle="One command center for your HoYoverse games."
    />

    <SurfaceCard>
      <p class="about-lead">
        Mehrak is committed to provide the best user experience to all our users through convenient
        commands and powerful utilities.
      </p>
    </SurfaceCard>

    <SurfaceCard>
      <h4 class="about-card-title">Why Mehrak?</h4>

      <div class="feature-grid">
        <div class="feature">
          <div class="feature-icon-wrap"><AppIcon name="user" /></div>
          <div>
            <h5 class="feature-title">User-First Approach</h5>
            <p class="feature-desc">
              Users are our main concern when developing Mehrak. The development thus far has been
              based on user feedback. We are committed to improve our services through user feedback
              and suggestions.
            </p>
          </div>
        </div>

        <div class="feature">
          <div class="feature-icon-wrap"><AppIcon name="shield" /></div>
          <div>
            <h5 class="feature-title">Security</h5>
            <p class="feature-desc">
              Mehrak uses passphrase-based encryption for HoYoLAB tokens stored by the service. The
              service receives your token and passphrase during profile registration and updates.
              When you authenticate, it receives your passphrase, decrypts the stored token, and
              uses it to request data from HoYoLAB. This is not zero-knowledge: transport protection
              and encryption at rest address different risks.
            </p>
          </div>
        </div>

        <div class="feature">
          <div class="feature-icon-wrap"><AppIcon name="dollar" /></div>
          <div>
            <h5 class="feature-title">Free</h5>
            <p class="feature-desc">
              All Mehrak services are provided for free. We are committed to keeping all our
              services free in the future, with no paywalls or premium benefits.
            </p>
          </div>
        </div>

        <div class="feature">
          <div class="feature-icon-wrap"><AppIcon name="star" /></div>
          <div>
            <h5 class="feature-title">Features</h5>
            <p class="feature-desc">
              Our vision is to be the most fully featured HoYoverse games Discord bot that covers
              all HoYoverse titles. You can be part of our journey by using Mehrak services.
            </p>
          </div>
        </div>

        <div class="feature">
          <div class="feature-icon-wrap"><AppIcon name="code" /></div>
          <div>
            <h5 class="feature-title">Open Source</h5>
            <p class="feature-desc">
              Mehrak is fully open-source. This allows you to see how your data is being used. You
              may audit the source code at any given time and voice your concerns.
            </p>
          </div>
        </div>
      </div>
    </SurfaceCard>

    <SurfaceCard>
      <h4 class="about-card-title">Self-Hosting</h4>
      <p class="about-text">
        We will not provide any instructions to self-host Mehrak. However, with the source code
        available, with enough technical expertise you can technically self-host Mehrak if you wish
        to. You must comply to our
        <a
          href="https://github.com/GamerYuan/MehrakBot/blob/master/LICENSE.txt"
          target="_blank"
          rel="noopener noreferrer"
          class="about-link"
          >license</a
        >
        to self-host.
      </p>
      <p class="about-text">
        Self-hosted Mehrak instances have no affiliation with the official Mehrak Bot. The Mehrak
        developers do not have control over what modifications have been made with self-hosted
        Mehrak instances.
      </p>
    </SurfaceCard>
  </div>
</template>

<style scoped>
.about {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.about-lead {
  font-size: 0.9375rem;
  color: var(--text-secondary);
  line-height: 1.7;
  margin: 0;
}

.about-card-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 1.25rem 0;
}

.about-text {
  font-size: 0.8125rem;
  color: var(--text-secondary);
  line-height: 1.7;
  margin: 0 0 0.75rem 0;
}

.about-text:last-child {
  margin-bottom: 0;
}

.about-link {
  color: var(--accent);
  text-decoration: none;
}

.about-link:hover {
  color: var(--accent-strong);
}

.feature-grid {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.feature {
  display: flex;
  gap: 0.875rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--border-primary);
}

.feature:last-child {
  padding-bottom: 0;
  border-bottom: none;
}

.feature-icon-wrap {
  width: 2rem;
  height: 2rem;
  display: grid;
  place-items: center;
  border-radius: 0.5rem;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 0.875rem;
  flex-shrink: 0;
  margin-top: 0.125rem;
}

.feature-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 0.25rem 0;
}

.feature-desc {
  font-size: 0.8125rem;
  color: var(--text-secondary);
  line-height: 1.65;
  margin: 0;
}
</style>
