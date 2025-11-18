<template>
  <div>
    <HeroSlider />
    <ProgramCards show-title />
    <ProgramCardNext />
    <ExperienceVideos />
  </div>
</template>

<script>
import HeroSlider from "../components/HeroSlider.vue";
import ProgramCards from "../components/ProgramCards.vue";
import ProgramCardNext from "../components/ProgramCardNext.vue";
import ExperienceVideos from "../components/ExperienceVideos.vue";

export default {
  name: "Home",
  components: {
    HeroSlider,
    ProgramCards,
    ProgramCardNext,
    ExperienceVideos
  },
};
</script>
