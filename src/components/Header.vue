<template>
  <v-app-bar :key="themeKey" dark elevation="4" height="60" style="background-color: #353637 !important;">
    <v-row class="align-center" no-gutters>
      <!-- Logo/Brand - Left Column -->
      <v-col cols="auto" class="d-flex align-center" style="padding: 0px 10px">
        <img
          src="/logo.jpg"
          alt="Nepal Travel Tours Logo"
          max-height="45"
          max-width="45"
          contain
          style="
            height: 45px;
            width: 45px;
            border-radius: 10px;
            cursor: pointer;
          "
          @click="goToHome"
        />
      </v-col>

      <!-- Navigation Links - Center Column -->
      <v-col class="d-flex justify-center">
        <v-btn
          v-for="item in menuItems"
          :key="item.text"
          :to="item.to"
          variant="text"
          class="mx-2"
          :color="isDark ? 'white' : 'white'"
          router
        >
          <v-icon left>{{ item.icon }}</v-icon>
          {{ item.text }}
        </v-btn>
      </v-col>

      <!-- Theme Toggle & Language Selection - Right Column -->
      <v-col cols="auto" class="d-flex align-center justify-end">
        <!-- Theme Toggle Button -->
        <v-btn
          variant="text"
          class="mx-2"
          color="white"
          @click="toggleTheme"
          :title="isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'"
        >
          <v-icon>{{ isDark ? 'mdi-weather-sunny' : 'mdi-weather-night' }}</v-icon>
        </v-btn>

        <!-- Language Selection Dropdown -->
        <v-menu>
          <template v-slot:activator="{ props }">
            <v-btn v-bind="props" variant="text" class="mx-2" color="white">
              <v-icon left>mdi-earth</v-icon>
              <v-icon right>mdi-chevron-down</v-icon>
            </v-btn>
          </template>
          <v-list>
            <v-list-item
              v-for="language in languages"
              :key="language.code"
              @click="changeLanguage(language.code)"
              :class="{
                'bg-primary-lighten-1': currentLanguage === language.code,
              }"
            >
              <v-list-item-title>{{ language.name }}</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-menu>
      </v-col>
    </v-row>
  </v-app-bar>
</template>

<script>
export default {
  name: "Header",
  data() {
    return {
      currentLanguage: "en",
      menuItems: [
        { text: "Home", to: "/", icon: "mdi-home" },
        { text: "Contact", to: "/contact", icon: "mdi-phone" },
        { text: "Gallery", to: "/gallery", icon: "mdi-image-multiple" },
        { text: "Programs", to: "/programs", icon: "mdi-view-grid" },
      ],
      languages: [
        { code: "en", name: "English" },
        { code: "sl", name: "Slovenia" },
      ],
    };
  },
  computed: {
    isDark() {
      return this.$vuetify.theme.global.name === 'dark';
    },
    themeKey() {
      // Force re-render when theme changes
      return this.$vuetify.theme.global.name;
    },
  },
  methods: {
    goToHome() {
      this.$router.push("/");
    },
    changeLanguage(languageCode) {
      this.currentLanguage = languageCode;
      // Here you can add logic to actually change the language
      // For now, we'll just update the current language state
      console.log(`Language changed to: ${languageCode}`);

      // You can emit an event to parent components or use a store
      // this.$emit('language-changed', languageCode);
    },
    toggleTheme() {
      const newTheme = this.isDark ? 'light' : 'dark';
      this.$vuetify.theme.global.name = newTheme;
      // Save theme preference to localStorage
      try {
        localStorage.setItem('theme', newTheme);
      } catch (e) {
        console.error('Failed to save theme preference:', e);
      }
    },
  },
};
</script>
