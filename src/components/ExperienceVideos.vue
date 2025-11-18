<template>
  <div class="pa-6 pt-0">
    <v-row>
      <v-col cols="12" class="text-center mb-8">
        <h2 class="section-title text-h3 font-weight-bold text-primary mb-4">
          Experience Videos
        </h2>
        <p class="section-subtitle text-h6 text-grey-darken-1">
          Watch real experiences from our travelers and discover what awaits you
          on your journey
        </p>
      </v-col>
    </v-row>
    <v-row>
      <v-col
        v-for="video in program.videos"
        :key="video.id"
        cols="12"
        md="3"
        class="mb-4"
      >
        <v-card elevation="2" rounded="lg">
          <div class="video-container">
            <iframe
              :src="video.embedUrl"
              title="Video player"
              allowfullscreen
              class="video-iframe"
            ></iframe>
          </div>
        </v-card>
        <v-row class="mt-2">
          <v-col cols="12" class="text-subtitle-1 pa-4 pb-2 font-weight-bold">
            {{ video.title }}
          </v-col>
          <v-col cols="12" class="pa-4 pt-0" style="color: #606060 !important">
            <p class="text-body-2">{{ video.description }}</p>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </div>
</template>
<script>
export default {
  name: "ExperienceVideos",
  data() {
    return {
      program: {
        videos: [
          {
            id: 1,
            title: "Where Tibet and Nepal Meet: Tsum Valley Trekking, Nepal Himalaya",
            description:
              "22 days of relaxing hiking on the Tsum Valley and Manaslu Circuit Trek, through the Nepal Himalayas, bordering Tibet. ",
            embedUrl: "https://www.youtube.com/embed/kbfs_RHYx7c",
          },
          {
            id: 2,
            title: "Discovering Authentic Everest | Everest Base Camp Silent Hike, Nepal Himalayas",
            description:
              "Join me on my relaxing silent hike to Everest Base Camp and beyond. Continuing my trek from the valleys below.",
            embedUrl: "https://www.youtube.com/embed/lji8NyYSIrE",
          },
          {
            id: 3,
            title: "Dhaulagiri real summit full video | The white mountain",
            description: "My first experienced on Dhaulagiri was disappointed because of the base camp’s dirty garbage",
            embedUrl: "https://www.youtube.com/embed/TpM8Cw528F4",
          },
          {
            id: 4,
            title: "Yogis Extreme cold weather endurance ( Inner Fire Practice ) _ Tibet Area .",
            description:
              "inner fire . Yogis Practice . endurance . cold weather . Tibet Area .",
            embedUrl: "https://www.youtube.com/embed/WAYxW7e44vQ",
          },
          {
            id: 5,
            title: "The Hidden Gem of Asia NEPAL Culture and Traditions",
            description:
              "Immerse yourself in the breathtaking landscapes of Nepal, a land of majestic mountains, vibrant cultures, and spiritual richness.",
            embedUrl: "https://www.youtube.com/embed/nuoLROWtqEk",
          },
          {
            id: 6,
            title: "A Himalayan Sanctuary in spring 🌸 Silent hiking to Annapurna Base Camp l Nepal",
            description:
              "A relaxing, ambient hike to Annapurna Base Camp in spring. Join us on this trek in the Nepal Himalayas as we climb from lush flowering forests into the heart of a Himalayan sanctuary",
            embedUrl: "https://www.youtube.com/embed/Otbu3b7XDe8",
          },
          {
            id: 7,
            title: "The Jungles Of Nepal in 4K | Chitwan National Park",
            description: "Experience Nepal like never before. Here's treading into its wild side with the Greater One Horned Rhino, Mugger Crocodile, the critically endangered Gharial and more.",
            embedUrl: "https://www.youtube.com/embed/GGHTF9QSpVg",
          },
          {
            id: 8,
            title: "Poon Hill – Trekking the Himalayas in 4K",
            description:
              "This 5-day backpacking trek was the pinnacle of a month long Nepal trip. With our sights set on Poon Hill,",
            embedUrl: "https://www.youtube.com/embed/6OOCiNKVUqs",
          },
        ],
      },
    };
  },
};
</script>
<style scoped>
.section-title {
  position: relative;
  display: inline-block;
  padding-bottom: 16px;
}

.section-title::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 80px;
  height: 4px;
  background: linear-gradient(
    90deg,
    var(--v-primary-base),
    var(--v-primary-lighten-1)
  );
  border-radius: 2px;
}

.section-subtitle {
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.6;
}

.video-container {
  position: relative;
  width: 100%;
  padding-bottom: 56.25%; /* 16:9 aspect ratio */
  overflow: hidden;
}

.video-iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: none;
}
</style>
