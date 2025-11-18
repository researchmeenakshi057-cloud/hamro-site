<template>
  <div v-if="program">
    <!-- Hero Section -->
    <v-img :src="program.image" height="400" cover class="hero-image">
      <div class="hero-overlay">
        <v-container class="fill-height d-flex align-center">
          <v-row>
            <v-col cols="12">
              <div class="text-white">
                <v-chip
                  :color="program.categoryColor"
                  size="large"
                  class="mb-4"
                >
                  <v-icon left>{{ program.categoryIcon }}</v-icon>
                  {{ program.category }}
                </v-chip>
                <h1 class="text-h2 font-weight-bold mb-4 text-shadow">
                  {{ program.title }}
                </h1>
                <p class="text-h5 mb-6 text-shadow">
                  {{ program.description }}
                </p>
                <div class="d-flex flex-wrap gap-4">
                  <v-btn
                    color="success"
                    size="x-large"
                    variant="elevated"
                    @click="bookNow"
                  >
                    <v-icon left>mdi-calendar-plus</v-icon>
                    Book now
                  </v-btn>
                </div>
              </div>
            </v-col>
          </v-row>
        </v-container>
      </div>
    </v-img>

    <!-- Program Details -->
    <div class="py-16 px-6 pt-4 pb-0" id="details">
      <v-row>
        <!-- Main Content -->
        <v-col cols="12" lg="9">
          <!-- Tabs Section -->
          <v-card class="mb-8" elevation="4">
            <v-tabs v-model="activeTab" bg-color="primary" color="white">
              <v-tab value="overview">
                <v-icon left>mdi-information</v-icon>
                Overview
              </v-tab>
              <v-tab value="gallery">
                <v-icon left>mdi-image-multiple</v-icon>
                Photos
              </v-tab>
            </v-tabs>

            <v-card-text class="pa-0">
              <v-window v-model="activeTab">
                <!-- Overview Tab -->
                <v-window-item value="overview">
                  <div class="pa-6 mb-4">
                    <p class="text-body-1 mb-4">
                      {{ program.detailedDescription }}
                    </p>
                    <p class="text-body-1">{{ program.additionalInfo }}</p>
                  </div>
                  <!-- Benefits -->
                  <v-card class="mb-8 mt-8" elevation="4">
                    <v-card-title class="text-h4 font-weight-bold pa-6">
                      <v-icon left color="success">mdi-star-circle</v-icon>
                      What You'll Gain
                    </v-card-title>
                    <v-card-text class="pa-6 pt-0">
                      <v-row>
                        <v-col
                          v-for="benefit in program.benefits"
                          :key="benefit.title"
                          cols="12"
                          md="6"
                          class="mb-4"
                        >
                          <div class="d-flex align-start">
                            <v-icon color="success" class="mr-3 mt-1">{{
                              benefit.icon
                            }}</v-icon>
                            <div>
                              <h4 class="text-h6 font-weight-bold mb-2">
                                {{ benefit.title }}
                              </h4>
                              <p class="text-body-2 text-grey-darken-1">
                                {{ benefit.description }}
                              </p>
                            </div>
                          </div>
                        </v-col>
                      </v-row>
                    </v-card-text>
                  </v-card>

                  <!-- Itinerary -->
                  <v-card class="mb-8" elevation="0">
                    <v-card-title class="text-h4 font-weight-bold pa-6">
                      <v-icon left color="info">mdi-map-marker-path</v-icon>
                      Detailed Itinerary
                    </v-card-title>
                    <v-card-text class="pa-6 pt-0">
                      <v-timeline density="compact" align="start">
                        <v-timeline-item
                          v-for="(day, index) in program.itinerary"
                          :key="index"
                          :dot-color="day.color || 'primary'"
                          size="small"
                        >
                          <template v-slot:icon>
                            <v-icon>{{ day.icon }}</v-icon>
                          </template>
                          <div>
                            <h4 class="text-h6 font-weight-bold mb-2">
                              {{ day.title }}
                            </h4>
                            <p class="text-body-2 mb-2">
                              {{ day.description }}
                            </p>
                            <div v-if="day.highlights" class="mb-2">
                              <strong>Highlights:</strong>
                              <ul class="mt-1">
                                <li
                                  v-for="highlight in day.highlights"
                                  :key="highlight"
                                  class="text-body-2"
                                >
                                  {{ highlight }}
                                </li>
                              </ul>
                            </div>
                            <v-chip
                              v-if="day.accommodation"
                              size="small"
                              color="info"
                              class="mr-2"
                            >
                              <v-icon left size="small">mdi-bed</v-icon>
                              {{ day.accommodation }}
                            </v-chip>
                            <v-chip
                              v-if="day.meals"
                              size="small"
                              color="success"
                            >
                              <v-icon left size="small">mdi-food</v-icon>
                              {{ day.meals }}
                            </v-chip>
                          </div>
                        </v-timeline-item>
                      </v-timeline>
                    </v-card-text>
                  </v-card>
                </v-window-item>

                <!-- Gallery Tab -->
                <v-window-item value="gallery">
                  <div class="pa-6">
                    <div
                      v-if="program.gallery && program.gallery.length > 0"
                      class="program-gallery"
                    >
                      <ProgramGallery
                        :images="program.gallery"
                      ></ProgramGallery>
                    </div>
                    <div v-else class="text-center py-12">
                      <v-icon size="64" color="grey-lighten-1"
                        >mdi-image-off</v-icon
                      >
                      <p class="text-body-1 text-grey-darken-1 mt-4">
                        No gallery images available
                      </p>
                    </div>
                  </div>
                </v-window-item>
              </v-window>
            </v-card-text>
          </v-card>

          <v-row>
            <!-- Comments Section -->
            <v-col cols="7" md="7">
              <v-card class="mb-0" elevation="0">
                <v-card-title class="text-title-1 font-weight-bold pa-6 pt-0">
                  <v-icon left color="primary">mdi-comment-multiple</v-icon>
                  Comments
                </v-card-title>
                <v-card-text class="pa-6 pt-0 pb-0">
                  <!-- Comment Input -->
                  <div class="mb-6">
                    <div class="mb-3 d-flex align-center">
                      <label class="text-body-2 mb-0 mr-1"
                        >Rate this program:
                      </label>
                      <v-rating
                        v-model="newRating"
                        color="warning"
                        density="compact"
                        size="large"
                        hover
                        half-increments
                      ></v-rating>
                    </div>
                    <v-textarea
                      v-model="newComment"
                      label="Write a comment..."
                      rows="3"
                      variant="outlined"
                      class="mb-3"
                      :rules="[rules.required]"
                    ></v-textarea>
                    <v-btn
                      color="primary"
                      variant="elevated"
                      @click="addComment"
                      :disabled="!newComment.trim() || !newRating"
                    >
                      <v-icon left>mdi-send</v-icon>
                      Post Comment
                    </v-btn>
                  </div>

                  <!-- Comments List -->
                  <v-divider class="mb-4"></v-divider>
                  <div v-if="comments.length === 0" class="text-center py-8">
                    <v-icon size="64" color="grey-lighten-1"
                      >mdi-comment-outline</v-icon
                    >
                    <p class="text-body-1 text-grey-darken-1 mt-4">
                      No comments yet. Be the first to comment!
                    </p>
                  </div>
                  <div v-else>
                    <div
                      v-for="comment in comments"
                      :key="comment.id"
                      class="comment-item mb-2"
                    >
                      <div class="d-flex">
                        <v-avatar color="#C1C3C4" size="40" class="mr-4">
                          <span class="text-white text-subtitle-2">{{
                            comment.initials
                          }}</span>
                        </v-avatar>
                        <div class="flex-grow-1">
                          <div
                            class="d-flex align-center justify-space-between mb-2"
                          >
                            <div class="d-flex align-center">
                              <span
                                class="text-subtitle-1 font-weight-bold mr-2"
                                >{{ comment.name }}</span
                              >
                              <v-rating
                                v-if="comment.rating"
                                :model-value="comment.rating"
                                color="warning"
                                density="compact"
                                size="small"
                                readonly
                                half-increments
                              ></v-rating>
                            </div>
                            <span class="text-caption text-medium-emphasis">{{
                              formatDate(comment.date)
                            }}</span>
                          </div>
                          <p class="text-body-1">{{ comment.text }}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </v-card-text>
              </v-card>
            </v-col>
            <!-- Review Summary -->
            <v-col cols="5" md="5">
              <ReviewSummary :comments="comments" />
            </v-col>
          </v-row>
        </v-col>

        <!-- Sidebar -->
        <v-col cols="12" lg="3">
          <!-- Quick Info -->
          <v-card class="mb-6" elevation="4">
            <v-card-title class="text-h5 font-weight-bold pa-4">
              <v-icon left color="primary">mdi-information-outline</v-icon>
              Quick Info
            </v-card-title>
            <v-card-text class="pa-4">
              <v-row>
                <v-col cols="16" md="6">
                  <div class="mb-4">
                    <div class="d-flex align-center mb-2">
                      <v-icon color="primary" class="mr-3"
                        >mdi-clock-outline</v-icon
                      >
                      <span class="text-body-1 font-weight-bold">Duration</span>
                    </div>
                    <p class="text-body-2 ml-8">{{ program.duration }}</p>
                  </div>
                </v-col>
                <v-col cols="6" md="6">
                  <div class="mb-4">
                    <div class="d-flex align-center mb-2">
                      <v-icon color="warning" class="mr-3">mdi-star</v-icon>
                      <span class="text-body-1 font-weight-bold">Rating</span>
                    </div>
                    <p class="text-body-2 ml-8">{{ program.rating }}</p>
                  </div>
                </v-col>
              </v-row>
              <v-row>
                <v-col cols="6" md="6">
                  <div class="mb-4">
                    <div class="d-flex align-center mb-2">
                      <v-icon color="purple" class="mr-3">mdi-terrain</v-icon>
                      <span class="text-body-1 font-weight-bold"
                        >Difficulty</span
                      >
                    </div>
                    <p class="text-body-2 ml-8">{{ program.difficulty }}</p>
                  </div>
                </v-col>
                <v-col cols="6" md="6">
                  <div class="mb-4">
                    <div class="d-flex align-center mb-2">
                      <v-icon color="orange" class="mr-3">mdi-calendar</v-icon>
                      <span class="text-body-1 font-weight-bold"
                        >Best Season</span
                      >
                    </div>
                    <p class="text-body-2 ml-8">{{ program.bestSeason }}</p>
                  </div>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>

          <!-- What's Included -->
          <v-card class="mb-6" elevation="4">
            <v-card-title class="text-h5 font-weight-bold pa-4">
              <v-icon left color="success">mdi-check-circle</v-icon>
              What's Included
            </v-card-title>
            <v-card-text class="pa-4">
              <v-list density="compact">
                <v-list-item
                  v-for="item in program.included"
                  :key="item"
                  density="compact"
                  class="px-0"
                >
                  <template v-slot:prepend>
                    <v-icon color="success" size="small">mdi-check</v-icon>
                  </template>
                  <v-list-item-title class="text-body-2">{{
                    item
                  }}</v-list-item-title>
                </v-list-item>
              </v-list>
            </v-card-text>
          </v-card>

          <!-- What's Not Included -->
          <v-card class="mb-6" elevation="4">
            <v-card-title class="text-h5 font-weight-bold pa-4">
              <v-icon left color="error">mdi-close-circle</v-icon>
              What's Not Included
            </v-card-title>
            <v-card-text class="pa-4">
              <v-list density="compact">
                <v-list-item
                  v-for="item in program.notIncluded"
                  :key="item"
                  class="px-0"
                >
                  <template v-slot:prepend>
                    <v-icon color="error" size="small">mdi-close</v-icon>
                  </template>
                  <v-list-item-title class="text-body-2">{{
                    item
                  }}</v-list-item-title>
                </v-list-item>
              </v-list>
            </v-card-text>
          </v-card>

          <!-- Book Now Card -->
          <v-card elevation="8" color="primary" dark>
            <v-card-title class="text-h5 font-weight-bold pa-4">
              <v-icon left>mdi-calendar-plus</v-icon>
              Ready to Book?
            </v-card-title>
            <v-card-text class="pa-4">
              <p class="text-body-1 mb-4">
                Don't miss out on this incredible experience! Book now and
                secure your spot.
              </p>
              <v-btn
                color="white"
                size="large"
                variant="elevated"
                block
                @click="bookNow"
              >
                <v-icon left>mdi-calendar-plus</v-icon>
                Book Now
              </v-btn>
            </v-card-text>
          </v-card>

          <!-- Videos -->
          <v-card class="mb-8 mt-4" elevation="0">
            <v-card-title class="text-title-1 font-weight-bold pa-6 pl-0">
              <v-icon left color="red">mdi-play-circle</v-icon>
              Experience Videos
            </v-card-title>
            <v-card-text class="pa-6 pt-0 pl-0">
              <v-row>
                <v-col
                  v-for="video in program.videos"
                  :key="video.id"
                  cols="12"
                  md="12"
                  class="mb-4"
                >
                  <v-card elevation="2">
                    <div class="video-container">
                      <iframe
                        :src="video.embedUrl"
                        title="Video player"
                        allowfullscreen
                        class="video-iframe"
                      ></iframe>
                    </div>
                    <div class="text-subtitle-1 pa-4 pb-2 font-weight-bold">
                      {{ video.title }}
                    </div>
                    <v-card-text class="pa-4 pt-0">
                      <p class="text-body-2">{{ video.description }}</p>
                    </v-card-text>
                  </v-card>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
                          <!-- Related Programs -->
        <v-row>
            <v-col cols="12">
              <v-toolbar color="primary" dark density="compact" elevation="2" class="mb-4">
                <v-toolbar-title class="text-subtitle-1 font-weight-bold">
                  <v-icon left>mdi-view-grid</v-icon>
                  Related Programs
                </v-toolbar-title>
              </v-toolbar>
              <ProgramCards :show-title="false" :slider-per-view="5" is-related-programs />
            </v-col>
          </v-row>
    </div>
  </div>

  <div v-else class="text-center pa-16">
    <v-progress-circular
      indeterminate
      size="64"
      color="primary"
    ></v-progress-circular>
    <p class="text-h6 mt-4">Loading program details...</p>
  </div>

  <!-- Image Lightbox Dialog -->
  <v-dialog
    v-model="imageLightboxOpen"
    class="lightbox-dialog"
    content-class="lightbox-dialog-content"
  >
    <div v-if="selectedImage" class="lightbox-container">
      <v-btn
        icon
        variant="text"
        class="lightbox-close-btn"
        @click="closeImageLightbox"
      >
        <v-icon color="white" size="32">mdi-close</v-icon>
      </v-btn>
      <v-img
        :src="selectedImage.src"
        :alt="selectedImage.alt"
        cover
        class="lightbox-image"
      ></v-img>
    </div>
  </v-dialog>
</template>

<script>
import ProgramGallery from "@/components/ProgramGallery.vue";
import ReviewSummary from "@/components/ReviewSummary.vue";
import ProgramCards from "@/components/ProgramCards.vue";
export default {
  name: "ProgramDetail",
  components: {
    ProgramGallery,
    ReviewSummary,
    ProgramCards,
  },
  props: {
    id: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      programs: {
        1: {
          id: 1,
          title: "Manaslu Circuit Trek",
          description:
            "Experience one of Nepal's most spectacular treks around the eighth highest mountain in the world.",
          detailedDescription:
            "The Manaslu Circuit Trek is one of Nepal's most challenging and rewarding treks, offering stunning views of the eighth highest mountain in the world. This 14-day journey takes you through diverse landscapes, from lush subtropical forests to high-altitude alpine meadows, providing an authentic Himalayan experience away from the crowds.",
          additionalInfo:
            "This trek is perfect for experienced trekkers seeking adventure and cultural immersion. You'll pass through traditional Tibetan-influenced villages, cross high mountain passes, and witness some of the most spectacular mountain scenery in Nepal.",
          image:
            "https://as2.ftcdn.net/jpg/15/11/03/01/1000_F_1511030100_gKcNAmzJ3rT3p9vEo1lFL4v6iUUedABs.webp",
          category: "Trekking",
          categoryColor: "orange",
          categoryIcon: "mdi-hiking",
          duration: "14 Days",
          price: "$1,200",
          rating: "4.9/5",
          groupSize: "Max 12",
          difficulty: "Challenging",
          bestSeason: "March-May",
          benefits: [
            {
              title: "Physical Fitness",
              description:
                "Build incredible endurance and strength through high-altitude trekking",
              icon: "mdi-dumbbell",
            },
            {
              title: "Cultural Immersion",
              description:
                "Experience authentic Tibetan culture in remote mountain villages",
              icon: "mdi-account-group",
            },
            {
              title: "Mental Resilience",
              description:
                "Develop mental toughness and determination through challenging terrain",
              icon: "mdi-brain",
            },
            {
              title: "Natural Beauty",
              description:
                "Witness some of the world's most spectacular mountain landscapes",
              icon: "mdi-image",
            },
            {
              title: "Adventure Skills",
              description:
                "Learn essential trekking and mountaineering techniques",
              icon: "mdi-compass",
            },
            {
              title: "Personal Growth",
              description:
                "Achieve a sense of accomplishment and personal transformation",
              icon: "mdi-trending-up",
            },
          ],
          itinerary: [
            {
              title: "Day 1: Arrival in Kathmandu",
              description:
                "Arrive in Kathmandu and meet your guide. Briefing about the trek.",
              highlights: ["Airport pickup", "Hotel check-in", "Trek briefing"],
              accommodation: "Hotel",
              meals: "Welcome dinner",
              icon: "mdi-airplane",
              color: "success",
            },
            {
              title: "Day 2: Drive to Soti Khola",
              description:
                "Scenic drive through the countryside to the trek starting point.",
              highlights: [
                "Countryside views",
                "Local villages",
                "River valleys",
              ],
              accommodation: "Teahouse",
              meals: "All meals",
              icon: "mdi-car",
              color: "info",
            },
            {
              title: "Day 3: Trek to Machha Khola",
              description:
                "Begin the trek through subtropical forests and terraced fields.",
              highlights: [
                "Forest trails",
                "Terraced fields",
                "River crossings",
              ],
              accommodation: "Teahouse",
              meals: "All meals",
              icon: "mdi-hiking",
              color: "primary",
            },
            {
              title: "Day 4-6: Ascend to Higher Altitudes",
              description:
                "Gradually gain altitude while acclimatizing to the mountain environment.",
              highlights: [
                "Altitude gain",
                "Mountain views",
                "Cultural villages",
              ],
              accommodation: "Teahouse",
              meals: "All meals",
              icon: "mdi-terrain",
              color: "warning",
            },
            {
              title: "Day 7-9: High Mountain Passes",
              description:
                "Cross challenging high-altitude passes with spectacular views.",
              highlights: ["High passes", "Glacier views", "Alpine meadows"],
              accommodation: "Teahouse",
              meals: "All meals",
              icon: "mdi-mountain",
              color: "error",
            },
            {
              title: "Day 10-12: Manaslu Base Camp",
              description:
                "Reach the base camp area and explore the surrounding peaks.",
              highlights: ["Base camp", "Peak views", "Glacier exploration"],
              accommodation: "Teahouse",
              meals: "All meals",
              icon: "mdi-campfire",
              color: "purple",
            },
            {
              title: "Day 13: Return Journey",
              description: "Begin the descent back to lower altitudes.",
              highlights: ["Descent", "Valley views", "Cultural sites"],
              accommodation: "Teahouse",
              meals: "All meals",
              icon: "mdi-arrow-down",
              color: "info",
            },
            {
              title: "Day 14: Return to Kathmandu",
              description:
                "Drive back to Kathmandu and celebrate your achievement.",
              highlights: ["Return drive", "Celebration dinner", "Certificate"],
              accommodation: "Hotel",
              meals: "Farewell dinner",
              icon: "mdi-trophy",
              color: "success",
            },
          ],
          videos: [
            {
              id: 1,
              title:
                "Where Tibet and Nepal Meet: Tsum Valley Trekking, Nepal Himalaya",
              description:
                "22 days of relaxing hiking on the Tsum Valley and Manaslu Circuit Trek, through the Nepal Himalayas, bordering Tibet. ",
              embedUrl: "https://www.youtube.com/embed/kbfs_RHYx7c",
            },
            {
              id: 2,
              title:
                "Discovering Authentic Everest | Everest Base Camp Silent Hike, Nepal Himalayas",
              description:
                "Join me on my relaxing silent hike to Everest Base Camp and beyond. Continuing my trek from the valleys below.",
              embedUrl: "https://www.youtube.com/embed/lji8NyYSIrE",
            },
            {
              id: 3,
              title: "Dhaulagiri real summit full video | The white mountain",
              description:
                "My first experienced on Dhaulagiri was disappointed because of the base camp’s dirty garbage",
              embedUrl: "https://www.youtube.com/embed/TpM8Cw528F4",
            },
          ],
          gallery: [
            {
              id: 1,
              src: "https://as2.ftcdn.net/jpg/15/11/03/01/1000_F_1511030100_gKcNAmzJ3rT3p9vEo1lFL4v6iUUedABs.webp",
              thumbnail:
                "https://as2.ftcdn.net/jpg/15/11/03/01/1000_F_1511030100_gKcNAmzJ3rT3p9vEo1lFL4v6iUUedABs.webp",
              alt: "Manaslu Circuit Trek mountain view",
            },
            {
              id: 2,
              src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
              thumbnail:
                "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
              alt: "Himalayan peaks",
            },
            {
              id: 3,
              src: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
              thumbnail:
                "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
              alt: "Mountain trail",
            },
            {
              id: 4,
              src: "https://highlandexpeditions.com/wp-content/uploads/2024/08/mustang-trek-1.jpg.webp",
              thumbnail:
                "https://highlandexpeditions.com/wp-content/uploads/2024/08/mustang-trek-1.jpg.webp",
              alt: "Alpine lake",
            },
            {
              id: 5,
              src: "https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
              thumbnail:
                "https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
              alt: "Mountain village",
            },
            {
              id: 6,
              src: "https://as2.ftcdn.net/jpg/15/11/03/01/1000_F_1511030100_gKcNAmzJ3rT3p9vEo1lFL4v6iUUedABs.webp",
              thumbnail:
                "https://as2.ftcdn.net/jpg/15/11/03/01/1000_F_1511030100_gKcNAmzJ3rT3p9vEo1lFL4v6iUUedABs.webp",
              alt: "Trekking group",
            },
          ],
          included: [
            "Professional trekking guide",
            "Porter service (1 porter per 2 trekkers)",
            "All accommodation during trek",
            "All meals during trek",
            "TIMS and Manaslu Conservation Area permits",
            "Transportation to/from trek starting point",
            "Basic first aid kit",
            "Emergency oxygen cylinder",
            "Trek completion certificate",
          ],
          notIncluded: [
            "International flights",
            "Nepal visa fees",
            "Travel insurance",
            "Personal trekking gear",
            "Tips for guide and porter",
            "Alcoholic beverages",
            "Personal expenses",
            "Emergency evacuation costs",
          ],
        },
        2: {
          id: 2,
          title: "Annapurna Base Camp Trek",
          description:
            "Journey to the base of the magnificent Annapurna massif.",
          detailedDescription:
            "The Annapurna Base Camp Trek is a classic Himalayan adventure that takes you to the heart of the Annapurna Sanctuary. This 12-day journey offers diverse landscapes, from rice terraces and rhododendron forests to high-altitude alpine meadows and glacial moraines.",
          additionalInfo:
            "Perfect for both beginners and experienced trekkers, this trek provides excellent acclimatization opportunities and stunning views of some of the world's highest peaks.",
          image:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
          category: "Trekking",
          categoryColor: "orange",
          categoryIcon: "mdi-hiking",
          duration: "12 Days",
          price: "$950",
          rating: "4.8/5",
          groupSize: "Max 15",
          difficulty: "Moderate",
          bestSeason: "March-May, September-November",
          benefits: [
            {
              title: "Mountain Views",
              description:
                "Witness spectacular views of Annapurna I, II, III, and IV peaks",
              icon: "mdi-image",
            },
            {
              title: "Cultural Experience",
              description: "Visit traditional Gurung and Magar villages",
              icon: "mdi-account-group",
            },
            {
              title: "Natural Diversity",
              description:
                "Experience diverse ecosystems from subtropical to alpine",
              icon: "mdi-tree",
            },
            {
              title: "Photography",
              description: "Capture stunning landscapes and cultural moments",
              icon: "mdi-camera",
            },
            {
              title: "Physical Challenge",
              description:
                "Build endurance through varied terrain and altitude",
              icon: "mdi-dumbbell",
            },
            {
              title: "Spiritual Journey",
              description:
                "Find peace and reflection in the mountain environment",
              icon: "mdi-meditation",
            },
          ],
          itinerary: [
            {
              title: "Day 1: Arrival in Kathmandu",
              description: "Arrive in Kathmandu and prepare for the trek.",
              highlights: ["Airport pickup", "Hotel check-in", "Gear check"],
              accommodation: "Hotel",
              meals: "Welcome dinner",
              icon: "mdi-airplane",
              color: "success",
            },
            {
              title: "Day 2: Drive to Pokhara",
              description: "Scenic drive to Pokhara, the gateway to Annapurna.",
              highlights: ["Mountain views", "Lake Phewa", "City exploration"],
              accommodation: "Hotel",
              meals: "All meals",
              icon: "mdi-car",
              color: "info",
            },
            {
              title: "Day 3: Drive to Nayapul, Trek to Tikhedhunga",
              description:
                "Begin the trek through terraced fields and villages.",
              highlights: [
                "Terraced fields",
                "Local villages",
                "River valleys",
              ],
              accommodation: "Teahouse",
              meals: "All meals",
              icon: "mdi-hiking",
              color: "primary",
            },
            {
              title: "Day 4-6: Ascend Through Forests",
              description:
                "Trek through rhododendron forests and gain altitude.",
              highlights: [
                "Forest trails",
                "Wildlife spotting",
                "Mountain views",
              ],
              accommodation: "Teahouse",
              meals: "All meals",
              icon: "mdi-tree",
              color: "success",
            },
            {
              title: "Day 7-9: High Altitude Trekking",
              description:
                "Reach higher altitudes with stunning mountain views.",
              highlights: ["Alpine meadows", "Glacier views", "High passes"],
              accommodation: "Teahouse",
              meals: "All meals",
              icon: "mdi-mountain",
              color: "warning",
            },
            {
              title: "Day 10: Annapurna Base Camp",
              description: "Reach the spectacular Annapurna Base Camp.",
              highlights: [
                "Base camp",
                "360° mountain views",
                "Glacier exploration",
              ],
              accommodation: "Teahouse",
              meals: "All meals",
              icon: "mdi-campfire",
              color: "error",
            },
            {
              title: "Day 11-12: Return Journey",
              description: "Descend back to Pokhara and return to Kathmandu.",
              highlights: ["Descent", "Valley views", "Celebration"],
              accommodation: "Hotel",
              meals: "Farewell dinner",
              icon: "mdi-trophy",
              color: "success",
            },
          ],
          videos: [
            {
              id: 1,
              title:
                "Where Tibet and Nepal Meet: Tsum Valley Trekking, Nepal Himalaya",
              description:
                "22 days of relaxing hiking on the Tsum Valley and Manaslu Circuit Trek, through the Nepal Himalayas, bordering Tibet. ",
              embedUrl: "https://www.youtube.com/embed/kbfs_RHYx7c",
            },
            {
              id: 2,
              title:
                "Discovering Authentic Everest | Everest Base Camp Silent Hike, Nepal Himalayas",
              description:
                "Join me on my relaxing silent hike to Everest Base Camp and beyond. Continuing my trek from the valleys below.",
              embedUrl: "https://www.youtube.com/embed/lji8NyYSIrE",
            },
            {
              id: 3,
              title: "Dhaulagiri real summit full video | The white mountain",
              description:
                "My first experienced on Dhaulagiri was disappointed because of the base camp’s dirty garbage",
              embedUrl: "https://www.youtube.com/embed/TpM8Cw528F4",
            },
            {
              id: 4,
              title:
                "Yogis Extreme cold weather endurance ( Inner Fire Practice ) _ Tibet Area .",
              description:
                "inner fire . Yogis Practice . endurance . cold weather . Tibet Area .",
              embedUrl: "https://www.youtube.com/embed/WAYxW7e44vQ",
            },
          ],
          included: [
            "Professional trekking guide",
            "Porter service",
            "All accommodation",
            "All meals during trek",
            "ACAP permit and TIMS card",
            "Transportation",
            "First aid kit",
            "Trek completion certificate",
          ],
          notIncluded: [
            "International flights",
            "Nepal visa",
            "Travel insurance",
            "Personal gear",
            "Tips",
            "Alcoholic beverages",
            "Personal expenses",
          ],
        },
        3: {
          id: 3,
          title: "Himalayan Meditation Retreat",
          description:
            "Find inner peace and spiritual awakening in the serene mountains.",
          detailedDescription:
            "Our Himalayan Meditation Retreat offers a transformative 7-day journey into the depths of mindfulness and spiritual awakening. Set in a traditional ashram surrounded by pristine mountain landscapes, this retreat combines ancient wisdom with modern meditation techniques.",
          additionalInfo:
            "Led by experienced meditation masters, this retreat provides the perfect environment for deep introspection, spiritual growth, and inner peace. The serene mountain setting amplifies the meditative experience.",
          image:
            "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
          category: "Meditation",
          categoryColor: "purple",
          categoryIcon: "mdi-meditation",
          duration: "7 Days",
          price: "$650",
          rating: "4.9/5",
          groupSize: "Max 20",
          difficulty: "Easy",
          bestSeason: "Year-round",
          benefits: [
            {
              title: "Inner Peace",
              description: "Achieve deep states of calm and inner tranquility",
              icon: "mdi-heart",
            },
            {
              title: "Stress Relief",
              description:
                "Learn powerful techniques to manage stress and anxiety",
              icon: "mdi-shield-heart",
            },
            {
              title: "Mental Clarity",
              description:
                "Develop focus and mental clarity through meditation",
              icon: "mdi-brain",
            },
            {
              title: "Spiritual Growth",
              description: "Deepen your spiritual understanding and connection",
              icon: "mdi-spa",
            },
            {
              title: "Emotional Balance",
              description:
                "Learn to manage emotions and find emotional stability",
              icon: "mdi-emoticon-happy",
            },
            {
              title: "Life Skills",
              description: "Acquire practical meditation skills for daily life",
              icon: "mdi-tools",
            },
          ],
          itinerary: [
            {
              title: "Day 1: Arrival and Orientation",
              description:
                "Arrive at the ashram and settle into the peaceful environment.",
              highlights: [
                "Welcome ceremony",
                "Room assignment",
                "Introduction to meditation",
              ],
              accommodation: "Ashram",
              meals: "Vegetarian meals",
              icon: "mdi-home",
              color: "success",
            },
            {
              title: "Day 2: Foundation Practices",
              description:
                "Learn basic meditation techniques and breathing exercises.",
              highlights: [
                "Breathing techniques",
                "Basic meditation",
                "Mindfulness introduction",
              ],
              accommodation: "Ashram",
              meals: "Vegetarian meals",
              icon: "mdi-lotus",
              color: "primary",
            },
            {
              title: "Day 3: Deepening Practice",
              description: "Progress to more advanced meditation techniques.",
              highlights: [
                "Advanced techniques",
                "Silent meditation",
                "Walking meditation",
              ],
              accommodation: "Ashram",
              meals: "Vegetarian meals",
              icon: "mdi-meditation",
              color: "purple",
            },
            {
              title: "Day 4: Silent Retreat Day",
              description:
                "Experience a full day of silent meditation practice.",
              highlights: [
                "Silent practice",
                "Deep meditation",
                "Inner reflection",
              ],
              accommodation: "Ashram",
              meals: "Vegetarian meals",
              icon: "mdi-volume-off",
              color: "info",
            },
            {
              title: "Day 5: Nature Meditation",
              description:
                "Practice meditation in the beautiful natural surroundings.",
              highlights: [
                "Nature meditation",
                "Mountain views",
                "Outdoor practice",
              ],
              accommodation: "Ashram",
              meals: "Vegetarian meals",
              icon: "mdi-tree",
              color: "success",
            },
            {
              title: "Day 6: Integration and Teaching",
              description: "Learn how to integrate meditation into daily life.",
              highlights: [
                "Daily practice",
                "Life integration",
                "Personal guidance",
              ],
              accommodation: "Ashram",
              meals: "Vegetarian meals",
              icon: "mdi-school",
              color: "warning",
            },
            {
              title: "Day 7: Departure and Blessing",
              description:
                "Receive final blessings and prepare for return journey.",
              highlights: ["Final blessing", "Certificate", "Departure"],
              accommodation: "Ashram",
              meals: "Farewell meal",
              icon: "mdi-handshake",
              color: "success",
            },
          ],
          videos: [
            {
              id: 1,
              title:
                "Where Tibet and Nepal Meet: Tsum Valley Trekking, Nepal Himalaya",
              description:
                "22 days of relaxing hiking on the Tsum Valley and Manaslu Circuit Trek, through the Nepal Himalayas, bordering Tibet. ",
              embedUrl: "https://www.youtube.com/embed/kbfs_RHYx7c",
            },
            {
              id: 2,
              title:
                "Discovering Authentic Everest | Everest Base Camp Silent Hike, Nepal Himalayas",
              description:
                "Join me on my relaxing silent hike to Everest Base Camp and beyond. Continuing my trek from the valleys below.",
              embedUrl: "https://www.youtube.com/embed/lji8NyYSIrE",
            },
            {
              id: 3,
              title: "Dhaulagiri real summit full video | The white mountain",
              description:
                "My first experienced on Dhaulagiri was disappointed because of the base camp’s dirty garbage",
              embedUrl: "https://www.youtube.com/embed/TpM8Cw528F4",
            },
            {
              id: 4,
              title:
                "Yogis Extreme cold weather endurance ( Inner Fire Practice ) _ Tibet Area .",
              description:
                "inner fire . Yogis Practice . endurance . cold weather . Tibet Area .",
              embedUrl: "https://www.youtube.com/embed/WAYxW7e44vQ",
            },
          ],
          included: [
            "Experienced meditation master",
            "Ashram accommodation",
            "All vegetarian meals",
            "Meditation sessions",
            "Personal guidance",
            "Meditation materials",
            "Certificate of completion",
            "Transportation to ashram",
          ],
          notIncluded: [
            "International flights",
            "Nepal visa",
            "Travel insurance",
            "Personal expenses",
            "Optional donations",
            "Additional services",
          ],
        },
        4: {
          id: 4,
          title: "Yoga & Wellness Program",
          description:
            "Rejuvenate your mind, body, and soul with our comprehensive yoga program.",
          detailedDescription:
            "Our 10-day Yoga & Wellness Program combines traditional Hatha and Vinyasa yoga with modern wellness practices. Set in beautiful natural surroundings, this program offers a holistic approach to health and well-being.",
          additionalInfo:
            "Perfect for all levels, from beginners to advanced practitioners. The program includes daily yoga sessions, wellness workshops, and healthy vegetarian cuisine.",
          image:
            "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
          category: "Yoga",
          categoryColor: "green",
          categoryIcon: "mdi-yoga",
          duration: "10 Days",
          price: "$750",
          rating: "4.8/5",
          groupSize: "Max 18",
          difficulty: "Easy to Moderate",
          bestSeason: "Year-round",
          benefits: [
            {
              title: "Physical Flexibility",
              description:
                "Improve flexibility, strength, and overall physical health",
              icon: "mdi-human-handsup",
            },
            {
              title: "Mental Wellness",
              description:
                "Reduce stress and improve mental clarity through yoga",
              icon: "mdi-brain",
            },
            {
              title: "Spiritual Connection",
              description:
                "Deepen your spiritual practice and inner connection",
              icon: "mdi-spa",
            },
            {
              title: "Healthy Lifestyle",
              description: "Learn healthy lifestyle habits and nutrition",
              icon: "mdi-food-apple",
            },
            {
              title: "Community",
              description:
                "Connect with like-minded individuals on a wellness journey",
              icon: "mdi-account-group",
            },
            {
              title: "Self-Discovery",
              description: "Explore your inner self and personal growth",
              icon: "mdi-magnify",
            },
          ],
          itinerary: [
            {
              title: "Day 1: Arrival and Assessment",
              description:
                "Arrive at the wellness center and assess your current practice level.",
              highlights: [
                "Welcome session",
                "Health assessment",
                "Introduction to program",
              ],
              accommodation: "Wellness Center",
              meals: "Healthy vegetarian",
              icon: "mdi-home",
              color: "success",
            },
            {
              title: "Day 2-3: Foundation Building",
              description:
                "Build a strong foundation with basic yoga poses and breathing.",
              highlights: [
                "Basic asanas",
                "Pranayama",
                "Meditation introduction",
              ],
              accommodation: "Wellness Center",
              meals: "Healthy vegetarian",
              icon: "mdi-lotus",
              color: "primary",
            },
            {
              title: "Day 4-5: Intermediate Practice",
              description:
                "Progress to intermediate poses and deeper practices.",
              highlights: [
                "Intermediate asanas",
                "Flow sequences",
                "Deep breathing",
              ],
              accommodation: "Wellness Center",
              meals: "Healthy vegetarian",
              icon: "mdi-yoga",
              color: "purple",
            },
            {
              title: "Day 6-7: Advanced Techniques",
              description: "Explore advanced poses and specialized practices.",
              highlights: ["Advanced asanas", "Arm balances", "Inversions"],
              accommodation: "Wellness Center",
              meals: "Healthy vegetarian",
              icon: "mdi-human-handsup",
              color: "warning",
            },
            {
              title: "Day 8-9: Wellness Integration",
              description: "Integrate yoga with other wellness practices.",
              highlights: [
                "Wellness workshops",
                "Nutrition guidance",
                "Lifestyle coaching",
              ],
              accommodation: "Wellness Center",
              meals: "Healthy vegetarian",
              icon: "mdi-heart",
              color: "success",
            },
            {
              title: "Day 10: Graduation and Departure",
              description:
                "Celebrate your progress and prepare for continued practice.",
              highlights: [
                "Final practice",
                "Certificate ceremony",
                "Future planning",
              ],
              accommodation: "Wellness Center",
              meals: "Celebration meal",
              icon: "mdi-trophy",
              color: "success",
            },
          ],
          videos: [
            {
              id: 1,
              title:
                "Where Tibet and Nepal Meet: Tsum Valley Trekking, Nepal Himalaya",
              description:
                "22 days of relaxing hiking on the Tsum Valley and Manaslu Circuit Trek, through the Nepal Himalayas, bordering Tibet. ",
              embedUrl: "https://www.youtube.com/embed/kbfs_RHYx7c",
            },
            {
              id: 2,
              title:
                "Discovering Authentic Everest | Everest Base Camp Silent Hike, Nepal Himalayas",
              description:
                "Join me on my relaxing silent hike to Everest Base Camp and beyond. Continuing my trek from the valleys below.",
              embedUrl: "https://www.youtube.com/embed/lji8NyYSIrE",
            },
            {
              id: 3,
              title: "Dhaulagiri real summit full video | The white mountain",
              description:
                "My first experienced on Dhaulagiri was disappointed because of the base camp’s dirty garbage",
              embedUrl: "https://www.youtube.com/embed/TpM8Cw528F4",
            },
            {
              id: 4,
              title:
                "Yogis Extreme cold weather endurance ( Inner Fire Practice ) _ Tibet Area .",
              description:
                "inner fire . Yogis Practice . endurance . cold weather . Tibet Area .",
              embedUrl: "https://www.youtube.com/embed/WAYxW7e44vQ",
            },
          ],
          included: [
            "Certified yoga instructors",
            "Wellness center accommodation",
            "All healthy vegetarian meals",
            "Daily yoga sessions",
            "Wellness workshops",
            "Personal guidance",
            "Yoga mat and props",
            "Certificate of completion",
          ],
          notIncluded: [
            "International flights",
            "Nepal visa",
            "Travel insurance",
            "Personal expenses",
            "Optional treatments",
            "Additional services",
          ],
        },
        5: {
          id: 5,
          title: "Cultural Heritage Tour",
          description:
            "Explore Nepal's rich cultural heritage through ancient temples and traditions.",
          detailedDescription:
            "Our 8-day Cultural Heritage Tour takes you on a journey through Nepal's rich history and traditions. Visit UNESCO World Heritage sites, ancient temples, and traditional villages to experience authentic Nepalese culture.",
          additionalInfo:
            "Perfect for culture enthusiasts and history lovers. This tour provides deep insights into Nepal's diverse ethnic groups, religious practices, and architectural heritage.",
          image:
            "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
          category: "Culture",
          categoryColor: "indigo",
          categoryIcon: "mdi-temple-hindu",
          duration: "8 Days",
          price: "$550",
          rating: "4.7/5",
          groupSize: "Max 16",
          difficulty: "Easy",
          bestSeason: "Year-round",
          benefits: [
            {
              title: "Cultural Understanding",
              description:
                "Gain deep insights into Nepalese culture and traditions",
              icon: "mdi-account-group",
            },
            {
              title: "Historical Knowledge",
              description: "Learn about Nepal's rich history and heritage",
              icon: "mdi-book-open",
            },
            {
              title: "Spiritual Experience",
              description:
                "Experience the spiritual aspects of Nepalese culture",
              icon: "mdi-temple-hindu",
            },
            {
              title: "Photography",
              description:
                "Capture stunning architectural and cultural moments",
              icon: "mdi-camera",
            },
            {
              title: "Local Interaction",
              description: "Interact with local communities and artisans",
              icon: "mdi-handshake",
            },
            {
              title: "Memorable Experiences",
              description:
                "Create lasting memories through authentic cultural experiences",
              icon: "mdi-heart",
            },
          ],
          itinerary: [
            {
              title: "Day 1: Arrival in Kathmandu",
              description:
                "Arrive in Kathmandu and begin your cultural journey.",
              highlights: [
                "Airport pickup",
                "Hotel check-in",
                "City orientation",
              ],
              accommodation: "Hotel",
              meals: "Welcome dinner",
              icon: "mdi-airplane",
              color: "success",
            },
            {
              title: "Day 2: Kathmandu Valley Temples",
              description:
                "Explore ancient temples and palaces in the Kathmandu Valley.",
              highlights: [
                "Pashupatinath Temple",
                "Boudhanath Stupa",
                "Swayambhunath",
              ],
              accommodation: "Hotel",
              meals: "All meals",
              icon: "mdi-temple-hindu",
              color: "primary",
            },
            {
              title: "Day 3: Patan Durbar Square",
              description:
                "Visit the historic Patan Durbar Square and traditional crafts.",
              highlights: [
                "Durbar Square",
                "Traditional crafts",
                "Local artisans",
              ],
              accommodation: "Hotel",
              meals: "All meals",
              icon: "mdi-palace",
              color: "info",
            },
            {
              title: "Day 4: Bhaktapur Heritage",
              description:
                "Explore the medieval city of Bhaktapur and its heritage.",
              highlights: [
                "Bhaktapur Durbar",
                "Pottery Square",
                "Traditional architecture",
              ],
              accommodation: "Hotel",
              meals: "All meals",
              icon: "mdi-city",
              color: "warning",
            },
            {
              title: "Day 5: Traditional Villages",
              description:
                "Visit traditional Newari villages and experience local life.",
              highlights: [
                "Village life",
                "Traditional houses",
                "Local customs",
              ],
              accommodation: "Hotel",
              meals: "All meals",
              icon: "mdi-home",
              color: "success",
            },
            {
              title: "Day 6: Religious Sites",
              description: "Visit important religious sites and monasteries.",
              highlights: [
                "Monasteries",
                "Religious ceremonies",
                "Spiritual practices",
              ],
              accommodation: "Hotel",
              meals: "All meals",
              icon: "mdi-church",
              color: "purple",
            },
            {
              title: "Day 7: Cultural Workshops",
              description:
                "Participate in cultural workshops and traditional activities.",
              highlights: [
                "Cooking class",
                "Craft workshops",
                "Cultural performances",
              ],
              accommodation: "Hotel",
              meals: "All meals",
              icon: "mdi-school",
              color: "orange",
            },
            {
              title: "Day 8: Departure",
              description: "Final day with cultural insights and departure.",
              highlights: ["Final insights", "Certificate", "Departure"],
              accommodation: "Hotel",
              meals: "Farewell dinner",
              icon: "mdi-trophy",
              color: "success",
            },
          ],
          videos: [
            {
              id: 1,
              title:
                "Where Tibet and Nepal Meet: Tsum Valley Trekking, Nepal Himalaya",
              description:
                "22 days of relaxing hiking on the Tsum Valley and Manaslu Circuit Trek, through the Nepal Himalayas, bordering Tibet. ",
              embedUrl: "https://www.youtube.com/embed/kbfs_RHYx7c",
            },
            {
              id: 2,
              title:
                "Discovering Authentic Everest | Everest Base Camp Silent Hike, Nepal Himalayas",
              description:
                "Join me on my relaxing silent hike to Everest Base Camp and beyond. Continuing my trek from the valleys below.",
              embedUrl: "https://www.youtube.com/embed/lji8NyYSIrE",
            },
            {
              id: 3,
              title: "Dhaulagiri real summit full video | The white mountain",
              description:
                "My first experienced on Dhaulagiri was disappointed because of the base camp’s dirty garbage",
              embedUrl: "https://www.youtube.com/embed/TpM8Cw528F4",
            },
            {
              id: 4,
              title:
                "Yogis Extreme cold weather endurance ( Inner Fire Practice ) _ Tibet Area .",
              description:
                "inner fire . Yogis Practice . endurance . cold weather . Tibet Area .",
              embedUrl: "https://www.youtube.com/embed/WAYxW7e44vQ",
            },
          ],
          included: [
            "Professional cultural guide",
            "All accommodation",
            "All meals",
            "Entrance fees to heritage sites",
            "Cultural workshops",
            "Transportation",
            "Cultural performances",
            "Certificate of participation",
          ],
          notIncluded: [
            "International flights",
            "Nepal visa",
            "Travel insurance",
            "Personal expenses",
            "Shopping",
            "Optional activities",
          ],
        },
        6: {
          id: 6,
          title: "Wildlife Safari Adventure",
          description:
            "Discover Nepal's incredible wildlife in Chitwan National Park.",
          detailedDescription:
            "Our 5-day Wildlife Safari Adventure takes you deep into Chitwan National Park, home to endangered species like the Bengal tiger, one-horned rhinoceros, and Asian elephant. Experience the thrill of wildlife spotting in their natural habitat.",
          additionalInfo:
            "Perfect for nature lovers and wildlife enthusiasts. This adventure combines safari activities with cultural experiences in the Tharu community.",
          image:
            "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
          category: "Wildlife",
          categoryColor: "brown",
          categoryIcon: "mdi-camera",
          duration: "5 Days",
          price: "$400",
          rating: "4.6/5",
          groupSize: "Max 12",
          difficulty: "Easy",
          bestSeason: "October-March",
          benefits: [
            {
              title: "Wildlife Spotting",
              description:
                "Spot rare and endangered species in their natural habitat",
              icon: "mdi-camera",
            },
            {
              title: "Nature Photography",
              description: "Capture stunning wildlife and nature photographs",
              icon: "mdi-camera-plus",
            },
            {
              title: "Conservation Awareness",
              description:
                "Learn about wildlife conservation and protection efforts",
              icon: "mdi-shield-heart",
            },
            {
              title: "Adventure Activities",
              description:
                "Experience thrilling safari activities and adventures",
              icon: "mdi-compass",
            },
            {
              title: "Cultural Exchange",
              description:
                "Interact with local Tharu communities and learn their traditions",
              icon: "mdi-account-group",
            },
            {
              title: "Environmental Education",
              description: "Gain knowledge about ecosystems and biodiversity",
              icon: "mdi-school",
            },
          ],
          itinerary: [
            {
              title: "Day 1: Arrival in Chitwan",
              description:
                "Arrive in Chitwan and settle into the jungle lodge.",
              highlights: [
                "Airport pickup",
                "Lodge check-in",
                "Safety briefing",
              ],
              accommodation: "Jungle Lodge",
              meals: "All meals",
              icon: "mdi-airplane",
              color: "success",
            },
            {
              title: "Day 2: Elephant Safari",
              description: "Experience wildlife from the back of an elephant.",
              highlights: [
                "Elephant ride",
                "Wildlife spotting",
                "Jungle exploration",
              ],
              accommodation: "Jungle Lodge",
              meals: "All meals",
              icon: "mdi-elephant",
              color: "primary",
            },
            {
              title: "Day 3: Jeep Safari",
              description: "Deep jungle safari in a 4WD vehicle.",
              highlights: ["Jeep safari", "Tiger tracking", "Bird watching"],
              accommodation: "Jungle Lodge",
              meals: "All meals",
              icon: "mdi-car",
              color: "info",
            },
            {
              title: "Day 4: Canoe Ride and Nature Walk",
              description:
                "Canoe ride on the Rapti River and guided nature walk.",
              highlights: ["Canoe ride", "Nature walk", "Bird watching"],
              accommodation: "Jungle Lodge",
              meals: "All meals",
              icon: "mdi-kayaking",
              color: "warning",
            },
            {
              title: "Day 5: Cultural Village Tour",
              description:
                "Visit Tharu villages and learn about local culture.",
              highlights: ["Village tour", "Cultural show", "Departure"],
              accommodation: "Jungle Lodge",
              meals: "All meals",
              icon: "mdi-home",
              color: "success",
            },
          ],
          videos: [
            {
              id: 1,
              title:
                "Where Tibet and Nepal Meet: Tsum Valley Trekking, Nepal Himalaya",
              description:
                "22 days of relaxing hiking on the Tsum Valley and Manaslu Circuit Trek, through the Nepal Himalayas, bordering Tibet. ",
              embedUrl: "https://www.youtube.com/embed/kbfs_RHYx7c",
            },
            {
              id: 2,
              title:
                "Discovering Authentic Everest | Everest Base Camp Silent Hike, Nepal Himalayas",
              description:
                "Join me on my relaxing silent hike to Everest Base Camp and beyond. Continuing my trek from the valleys below.",
              embedUrl: "https://www.youtube.com/embed/lji8NyYSIrE",
            },
            {
              id: 3,
              title: "Dhaulagiri real summit full video | The white mountain",
              description:
                "My first experienced on Dhaulagiri was disappointed because of the base camp’s dirty garbage",
              embedUrl: "https://www.youtube.com/embed/TpM8Cw528F4",
            },
            {
              id: 4,
              title:
                "Yogis Extreme cold weather endurance ( Inner Fire Practice ) _ Tibet Area .",
              description:
                "inner fire . Yogis Practice . endurance . cold weather . Tibet Area .",
              embedUrl: "https://www.youtube.com/embed/WAYxW7e44vQ",
            },
          ],
          included: [
            "Professional wildlife guide",
            "Jungle lodge accommodation",
            "All meals",
            "Elephant safari",
            "Jeep safari",
            "Canoe ride",
            "Nature walk",
            "Cultural village tour",
            "Park entrance fees",
          ],
          notIncluded: [
            "International flights",
            "Nepal visa",
            "Travel insurance",
            "Personal expenses",
            "Optional activities",
            "Tips",
          ],
        },
      },
      newComment: "",
      newRating: 0,
      comments: [
        {
          id: 1,
          name: "Sarah Johnson",
          text: "This trek was absolutely amazing! The views were breathtaking and our guide was fantastic. Highly recommend!",
          date: new Date("2024-01-15"),
          avatarColor: "primary",
          initials: "SJ",
          rating: 2,
        },
        {
          id: 2,
          name: "Michael Chen",
          text: "One of the best experiences of my life. The Manaslu Circuit offers incredible diversity in landscapes and culture.",
          date: new Date("2024-02-20"),
          avatarColor: "success",
          initials: "MC",
          rating: 3,
        },
        {
          id: 3,
          name: "Emma Williams",
          text: "Challenging but so rewarding! The tea houses were cozy and the food was delicious. Can't wait to come back!",
          date: new Date("2024-03-10"),
          avatarColor: "warning",
          initials: "EW",
          rating: 5,
        },
        {
          id: 3,
          name: "Emma Williams",
          text: "Challenging but so rewarding! The tea houses were cozy and the food was delicious. Can't wait to come back!",
          date: new Date("2024-03-10"),
          avatarColor: "warning",
          initials: "EW",
          rating: 5,
        },
      ],
      rules: {
        required: (value) => !!value || "Comment is required",
      },
      avatarColors: [
        "primary",
        "success",
        "warning",
        "error",
        "info",
        "purple",
        "pink",
        "orange",
      ],
      activeTab: "overview",
      imageLightboxOpen: false,
      selectedImage: null,
    };
  },
  computed: {
    program() {
      return this.programs[this.id];
    },
  },
  methods: {
    scrollToDetails() {
      document.getElementById("details").scrollIntoView({ behavior: "smooth" });
    },
    bookNow() {
      this.$router.push("/contact");
    },
    addComment() {
      if (!this.newComment.trim() || !this.newRating) return;

      const names = [
        "John Doe",
        "Jane Smith",
        "Alex Brown",
        "Maria Garcia",
        "David Lee",
        "Lisa Anderson",
      ];
      const randomName = names[Math.floor(Math.random() * names.length)];
      const initials = randomName
        .split(" ")
        .map((n) => n[0])
        .join("");
      const avatarColor =
        this.avatarColors[Math.floor(Math.random() * this.avatarColors.length)];

      const newCommentObj = {
        id: this.comments.length + 1,
        name: randomName,
        text: this.newComment.trim(),
        date: new Date(),
        avatarColor: avatarColor,
        initials: initials,
        rating: this.newRating,
      };

      this.comments.unshift(newCommentObj);
      this.newComment = "";
      this.newRating = 0;
    },
    formatDate(date) {
      const now = new Date();
      const commentDate = new Date(date);
      const diffInSeconds = Math.floor((now - commentDate) / 1000);

      if (diffInSeconds < 60) {
        return "Just now";
      } else if (diffInSeconds < 3600) {
        const minutes = Math.floor(diffInSeconds / 60);
        return `${minutes} minute${minutes > 1 ? "s" : ""} ago`;
      } else if (diffInSeconds < 86400) {
        const hours = Math.floor(diffInSeconds / 3600);
        return `${hours} hour${hours > 1 ? "s" : ""} ago`;
      } else if (diffInSeconds < 604800) {
        const days = Math.floor(diffInSeconds / 86400);
        return `${days} day${days > 1 ? "s" : ""} ago`;
      } else {
        return commentDate.toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        });
      }
    },
    openImageLightbox(image) {
      this.selectedImage = image;
      this.imageLightboxOpen = true;
    },
    closeImageLightbox() {
      this.imageLightboxOpen = false;
      this.selectedImage = null;
    },
  },
};
</script>

<style scoped>
.hero-image {
  position: relative;
}

.hero-overlay {
  background: linear-gradient(45deg, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.2));
  height: 100%;
}

.text-shadow {
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
}

.video-container {
  position: relative;
  width: 100%;
  height: 0;
  padding-bottom: 56.25%; /* 16:9 aspect ratio */
}

.video-iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.gap-4 {
  gap: 1rem;
}

.comment-item {
  padding: 8px 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}

.comment-item:last-child {
  border-bottom: none;
}

/* Gallery Styles */
.gallery-item-col {
  padding: 8px;
}

.gallery-item {
  position: relative;
  overflow: hidden;
  border-radius: 8px;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  height: 100%;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.gallery-item:hover {
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
}

.gallery-image {
  width: 100%;
  height: 100%;
  transition: transform 0.5s ease;
}

.gallery-item:hover .gallery-image {
  transform: scale(1.1);
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0) 0%,
    rgba(0, 0, 0, 0.7) 100%
  );
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.gallery-item:hover .image-overlay {
  opacity: 1;
}

.overlay-content {
  text-align: center;
  transform: translateY(20px);
  transition: transform 0.3s ease;
}

.gallery-item:hover .overlay-content {
  transform: translateY(0);
}

/* Lightbox Styles */
.lightbox-dialog :deep(.v-overlay__content) {
  background: transparent !important;
  max-width: 100vw !important;
  max-height: 100vh !important;
  width: 100vw !important;
  height: 100vh !important;
  margin: 0 !important;
  padding: 0 !important;
  box-shadow: none !important;
}

.lightbox-dialog-content {
  width: 100vw !important;
  height: 100vh !important;
  max-width: 100vw !important;
  max-height: 100vh !important;
  margin: 0 !important;
  padding: 0 !important;
}

.lightbox-container {
  position: relative;
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.95);
}

.lightbox-close-btn {
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 10;
  background: rgba(0, 0, 0, 0.5) !important;
  backdrop-filter: blur(4px);
}

.lightbox-close-btn:hover {
  background: rgba(0, 0, 0, 0.7) !important;
}

.lightbox-image {
  width: 100%;
  height: 100vh;
  object-fit: cover;
}
</style>
