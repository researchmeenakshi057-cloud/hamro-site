<template>
  <v-footer :key="themeKey" dark class="mt-0 footer-white-text" style="background-color: #353637 !important;">
    <v-container>
      <v-row class="py-8">
        <v-col cols="12" md="4" class="footer-column">
          <h3 class="text-h5 font-weight-bold mb-4">
            <v-icon left>mdi-mountain</v-icon>
            Nepal Travel Tours
          </h3>
          <p class="text-body-2 mb-4 footer-description">
            Discover the beauty of Nepal through our carefully curated travel
            experiences. From majestic mountains to spiritual retreats, we offer
            unforgettable journeys.
          </p>
          <div class="d-flex social-icons">
            <v-btn
              v-for="social in socialLinks"
              :key="social.name"
              :href="social.url"
              target="_blank"
              icon
              variant="text"
              color="white"
              size="small"
              class="mr-2"
            >
              <v-icon size="24">{{ social.icon }}</v-icon>
            </v-btn>
          </div>
        </v-col>

        <v-col cols="12" md="4" class="footer-column">
          <h4 class="text-h6 font-weight-bold mb-4">Quick Links</h4>
          <div class="quick-links">
            <a
              v-for="link in quickLinks"
              :key="link.text"
              :href="link.href"
              class="quick-link-item"
            >
              <v-icon size="18" class="link-icon">{{ link.icon }}</v-icon>
              <span class="text-body-2">{{ link.text }}</span>
            </a>
          </div>
        </v-col>

        <v-col cols="12" md="4" class="footer-column">
          <h4 class="text-h6 font-weight-bold mb-4">Contact Info</h4>
          <div class="contact-info">
            <div class="contact-item">
              <v-icon size="18" class="contact-icon">mdi-map-marker</v-icon>
              <span class="text-body-2">Kathmandu, Nepal</span>
            </div>
            <div class="contact-item">
              <v-icon size="18" class="contact-icon">mdi-phone</v-icon>
              <span class="text-body-2">+977-1-1234567</span>
            </div>
            <div class="contact-item">
              <v-icon size="18" class="contact-icon">mdi-email</v-icon>
              <span class="text-body-2">info@nepaltraveltours.com</span>
            </div>
          </div>
        </v-col>
      </v-row>

      <v-divider class="my-4"></v-divider>

      <v-row class="align-center py-2">
        <v-col cols="12" md="6" class="text-center text-md-left">
          <span class="text-body-2">
            © {{ currentYear }} Nepal Travel Tours. All rights reserved.
          </span>
        </v-col>
        <v-col cols="12" md="6" class="text-center text-md-right">
          <span class="text-body-2">
            Made with <v-icon color="red" size="small">mdi-heart</v-icon> in
            Nepal
          </span>
        </v-col>
      </v-row>
    </v-container>
  </v-footer>
</template>

<script>
export default {
  name: "Footer",
  data() {
    return {
      currentYear: new Date().getFullYear(),
      socialLinks: [
        { name: "Facebook", icon: "mdi-facebook", url: "#" },
        { name: "Instagram", icon: "mdi-instagram", url: "#" },
        { name: "Twitter", icon: "mdi-twitter", url: "#" },
        { name: "YouTube", icon: "mdi-youtube", url: "#" },
      ],
      quickLinks: [
        { text: "Contact", href: "#", icon: "mdi-phone" },
        { text: "Privacy Policy", href: "#", icon: "mdi-shield-check" },
      ],
    };
  },
  computed: {
    themeKey() {
      // Force re-render when theme changes
      return this.$vuetify.theme.global.name;
    },
  },
};
</script>
<style scoped>
.footer-white-text,
.footer-white-text * {
  color: white !important;
}

.footer-white-text h3,
.footer-white-text h4,
.footer-white-text p,
.footer-white-text span,
.footer-white-text a,
.footer-white-text .text-body-2,
.footer-white-text .text-h5,
.footer-white-text .text-h6 {
  color: white !important;
}

.footer-column {
  display: flex;
  flex-direction: column;
}

.footer-description {
  line-height: 1.6;
  opacity: 0.9;
}

.social-icons {
  margin-top: 8px;
}

.quick-links {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.quick-link-item {
  display: flex;
  align-items: center;
  text-decoration: none;
  color: white !important;
  transition: opacity 0.2s;
  padding: 4px 0;
}

.quick-link-item:hover {
  opacity: 0.8;
  text-decoration: none;
}

.link-icon {
  margin-right: 8px;
  flex-shrink: 0;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.contact-item {
  display: flex;
  align-items: center;
  padding: 4px 0;
}

.contact-icon {
  margin-right: 8px;
  flex-shrink: 0;
}

@media (min-width: 960px) {
  .footer-column {
    text-align: left;
  }
}

@media (max-width: 959px) {
  .footer-column {
    text-align: center;
    margin-bottom: 32px;
  }

  .social-icons {
    justify-content: center;
  }
}
</style>
