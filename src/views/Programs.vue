<template>
  <div class="pt-8 pb-8 px-6">
    <v-row>
      <v-col
        v-for="program in programs"
        :key="program.id"
        cols="12"
        sm="6"
        md="4"
        lg="3"
        class="mb-4"
      >
        <v-card class="program-card" elevation="12" hover>
          <v-img :src="program.image" height="250" cover class="card-image">
            <div class="image-overlay">
              <v-chip :color="program.categoryColor" size="large" class="ma-2">
                <v-icon left>{{ program.categoryIcon }}</v-icon>
                {{ program.category }}
              </v-chip>
            </div>
          </v-img>

          <v-card-title class="text-h5 font-weight-bold pa-6 pb-2">
            {{ program.title }}
          </v-card-title>

          <v-card-text class="pa-6 pt-2 pb-0">
            <p class="text-body-1 text-medium-emphasis mb-4 description-text">
              {{ program.description }}
            </p>

            <!-- Row 1: Days and Rating -->
            <v-row class="mb-2 mt-3">
              <v-col cols="4" class="py-0">
                <div class="d-flex align-center">
                  <v-icon color="primary" class="mr-2"
                    >mdi-clock-outline</v-icon
                  >
                  <span class="text-body-2">{{ program.duration }}</span>
                </div>
              </v-col>
              <v-col cols="7" class="py-0 d-flex justify-end">
                <div class="d-flex justify-end">
                  <v-icon color="warning" class="mr-2">mdi-star</v-icon>
                  <span class="text-body-2"
                    >{{ program.rating }} ({{
                      program.commentsCount
                    }}
                    reviews)</span
                  >
                </div>
              </v-col>
            </v-row>
          </v-card-text>

          <v-card-actions class="pa-6 pt-0">
            <v-btn
              color="primary"
              variant="tonal"
              size="large"
              block
              @click="readMore(program)"
            >
              <v-icon left class="pr-2">mdi-book-open</v-icon>
              Read More
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script>
export default {
  name: "Programs",
  data() {
    return {
      programs: [
        {
          id: 1,
          title: "Manaslu Circuit Trek",
          description:
            "Experience one of Nepal's most spectacular treks around the eighth highest mountain in the world. This challenging yet rewarding journey offers stunning views and cultural immersion.",
          image:
            "https://as2.ftcdn.net/jpg/15/11/03/01/1000_F_1511030100_gKcNAmzJ3rT3p9vEo1lFL4v6iUUedABs.webp",
          category: "Trekking",
          categoryColor: "orange",
          categoryIcon: "mdi-hiking",
          duration: "14 Days",
          price: "$1,200",
          rating: "4.9/5",
          groupSize: "Max 12",
          commentsCount: 5,
        },
        {
          id: 2,
          title: "Annapurna Base Camp Trek",
          description:
            "Journey to the base of the magnificent Annapurna massif. This classic trek combines breathtaking mountain scenery with diverse landscapes and rich cultural experiences.",
          image:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
          category: "Trekking",
          categoryColor: "orange",
          categoryIcon: "mdi-hiking",
          duration: "12 Days",
          price: "$950",
          rating: "4.8/5",
          groupSize: "Max 15",
          commentsCount: 100,
        },
        {
          id: 3,
          title: "Himalayan Meditation Retreat",
          description:
            "Find inner peace and spiritual awakening in the serene mountains of Nepal. Join our meditation retreats led by experienced masters in traditional ashrams.",
          image:
            "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
          category: "Meditation",
          categoryColor: "purple",
          categoryIcon: "mdi-meditation",
          duration: "7 Days",
          price: "$650",
          rating: "4.9/5",
          groupSize: "Max 20",
          commentsCount: 100,
        },
        {
          id: 4,
          title: "Yoga & Wellness Program",
          description:
            "Rejuvenate your mind, body, and soul with our comprehensive yoga program. Practice in beautiful natural settings with certified instructors.",
          image:
            "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
          category: "Yoga",
          categoryColor: "green",
          categoryIcon: "mdi-yoga",
          duration: "10 Days",
          price: "$750",
          rating: "4.8/5",
          groupSize: "Max 18",
          commentsCount: 100,
        },
        {
          id: 5,
          title: "Cultural Heritage Tour",
          description:
            "Explore Nepal's rich cultural heritage through ancient temples, monasteries, and traditional villages. Experience authentic local life and traditions.",
          image:
            "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
          category: "Culture",
          categoryColor: "indigo",
          categoryIcon: "mdi-temple-hindu",
          duration: "8 Days",
          price: "$550",
          rating: "4.7/5",
          groupSize: "Max 16",
          commentsCount: 100,
        },
        {
          id: 6,
          title: "Wildlife Safari Adventure",
          description:
            "Discover Nepal's incredible wildlife in Chitwan National Park. Spot rhinos, tigers, and exotic birds in their natural habitat.",
          image:
            "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
          category: "Wildlife",
          categoryColor: "brown",
          categoryIcon: "mdi-camera",
          duration: "5 Days",
          price: "$400",
          rating: "4.6/5",
          groupSize: "Max 12",
          commentsCount: 100,
        },
        {
          id: 7,
          title: "Everest Base Camp Trek",
          description:
            "Embark on the ultimate adventure to the base of the world's highest mountain. Experience Sherpa culture and witness breathtaking Himalayan panoramas.",
          image:
            "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
          category: "Trekking",
          categoryColor: "orange",
          categoryIcon: "mdi-hiking",
          duration: "16 Days",
          price: "$1,500",
          rating: "4.9/5",
          groupSize: "Max 12",
          commentsCount: 150,
        },
        {
          id: 8,
          title: "White Water Rafting Adventure",
          description:
            "Navigate through thrilling rapids on Nepal's pristine rivers. Experience adrenaline-pumping rafting on the Trishuli or Seti rivers with professional guides.",
          image:
            "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
          category: "Adventure",
          categoryColor: "blue",
          categoryIcon: "mdi-kayaking",
          duration: "3 Days",
          price: "$250",
          rating: "4.7/5",
          groupSize: "Max 8",
          commentsCount: 85,
        },
        {
          id: 9,
          title: "Paragliding in Pokhara",
          description:
            "Soar like a bird over the beautiful Pokhara valley with stunning views of the Annapurna range. Experience tandem paragliding with certified pilots.",
          image:
            "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
          category: "Adventure",
          categoryColor: "blue",
          categoryIcon: "mdi-parachute",
          duration: "1 Day",
          price: "$120",
          rating: "4.8/5",
          groupSize: "Max 4",
          commentsCount: 120,
        },
        {
          id: 10,
          title: "Langtang Valley Trek",
          description:
            "Explore the beautiful Langtang region with its diverse landscapes, traditional Tamang villages, and close-up views of Langtang Lirung and other peaks.",
          image:
            "https://www.magicalnepal.com/wp-content/uploads/2023/03/Langtang-valley-trek.jpeg",
          category: "Trekking",
          categoryColor: "orange",
          categoryIcon: "mdi-hiking",
          duration: "10 Days",
          price: "$850",
          rating: "4.7/5",
          groupSize: "Max 12",
          commentsCount: 95,
        },
        {
          id: 11,
          title: "Bungee Jumping at The Last Resort",
          description:
            "Take the ultimate leap of faith from a 160-meter suspension bridge over the Bhote Koshi River. One of the world's highest bungee jumps awaits you.",
          image:
            "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
          category: "Adventure",
          categoryColor: "blue",
          categoryIcon: "mdi-diving-scuba",
          duration: "1 Day",
          price: "$100",
          rating: "4.9/5",
          groupSize: "Max 6",
          commentsCount: 200,
        },
        {
          id: 12,
          title: "Mountain Biking Tour",
          description:
            "Cycle through Nepal's diverse terrain from mountain trails to valley roads. Experience the thrill of mountain biking with stunning Himalayan backdrops.",
          image:
            "https://images.unsplash.com/photo-1571068316344-75bc76f77890?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
          category: "Adventure",
          categoryColor: "blue",
          categoryIcon: "mdi-bike",
          duration: "7 Days",
          price: "$600",
          rating: "4.6/5",
          groupSize: "Max 10",
          commentsCount: 75,
        },
        {
          id: 13,
          title: "Poon Hill Sunrise Trek",
          description:
            "A shorter trek perfect for beginners, offering spectacular sunrise views over the Annapurna and Dhaulagiri ranges from Poon Hill viewpoint.",
          image:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
          category: "Trekking",
          categoryColor: "orange",
          categoryIcon: "mdi-hiking",
          duration: "5 Days",
          price: "$450",
          rating: "4.8/5",
          groupSize: "Max 15",
          commentsCount: 180,
        },
        {
          id: 14,
          title: "Bird Watching Expedition",
          description:
            "Discover Nepal's rich avian diversity with over 800 bird species. Perfect for nature enthusiasts and photographers in Chitwan and Koshi Tappu.",
          image:
            "https://images.unsplash.com/photo-1444464666168-49d633b86797?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
          category: "Wildlife",
          categoryColor: "brown",
          categoryIcon: "mdi-bird",
          duration: "4 Days",
          price: "$350",
          rating: "4.7/5",
          groupSize: "Max 8",
          commentsCount: 60,
        },
        {
          id: 15,
          title: "Upper Mustang Trek",
          description:
            "Explore the ancient kingdom of Mustang, a restricted area with Tibetan culture, unique landscapes, and ancient cave monasteries. A truly unique experience.",
          image:
            "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
          category: "Trekking",
          categoryColor: "orange",
          categoryIcon: "mdi-hiking",
          duration: "14 Days",
          price: "$1,800",
          rating: "4.9/5",
          groupSize: "Max 10",
          commentsCount: 110,
        },
        {
          id: 16,
          title: "Rock Climbing Adventure",
          description:
            "Test your skills on Nepal's natural rock faces. From beginner-friendly routes to challenging climbs, experience rock climbing in the Himalayas.",
          image:
            "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
          category: "Adventure",
          categoryColor: "blue",
          categoryIcon: "mdi-mountain",
          duration: "3 Days",
          price: "$280",
          rating: "4.6/5",
          groupSize: "Max 6",
          commentsCount: 45,
        },
        {
          id: 17,
          title: "Photography Tour",
          description:
            "Capture Nepal's stunning landscapes, vibrant culture, and diverse wildlife through expert-guided photography tours. Perfect for photography enthusiasts.",
          image:
            "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
          category: "Culture",
          categoryColor: "indigo",
          categoryIcon: "mdi-camera",
          duration: "6 Days",
          price: "$550",
          rating: "4.8/5",
          groupSize: "Max 8",
          commentsCount: 90,
        },
        {
          id: 18,
          title: "Cooking Class & Food Tour",
          description:
            "Learn to cook authentic Nepali dishes and explore local food culture. Visit markets, learn traditional recipes, and enjoy delicious meals.",
          image:
            "https://images.unsplash.com/photo-1556910103-1c02745aae4d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
          category: "Culture",
          categoryColor: "indigo",
          categoryIcon: "mdi-chef-hat",
          duration: "2 Days",
          price: "$150",
          rating: "4.9/5",
          groupSize: "Max 12",
          commentsCount: 140,
        },
        {
          id: 19,
          title: "Village Homestay Experience",
          description:
            "Immerse yourself in authentic Nepali village life. Stay with local families, participate in daily activities, and experience traditional hospitality.",
          image:
            "https://images.unsplash.com/photo-1511593358241-7eea1f3c84e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
          category: "Culture",
          categoryColor: "indigo",
          categoryIcon: "mdi-home",
          duration: "4 Days",
          price: "$200",
          rating: "4.8/5",
          groupSize: "Max 8",
          commentsCount: 105,
        },
        {
          id: 20,
          title: "Zip Lining Adventure",
          description:
            "Experience the longest and steepest zip line in the world! Soar over the beautiful Pokhara valley at speeds up to 120 km/h with breathtaking views.",
          image:
            "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
          category: "Adventure",
          categoryColor: "blue",
          categoryIcon: "mdi-airplane",
          duration: "1 Day",
          price: "$90",
          rating: "4.9/5",
          groupSize: "Max 4",
          commentsCount: 175,
        },
      ],
    };
  },
  methods: {
    readMore(program) {
      this.$router.push(`/program/${program.id}`);
    },
  },
};
</script>

<style scoped>
.program-card {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  height: 100%;
}

.program-card:hover {
  transform: translateY(-12px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.2), 0 6px 12px rgba(0, 0, 0, 0.15) !important;
}

.card-image {
  position: relative;
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(45deg, rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.3));
}

.description-text {
  min-height: 120px;
  text-align: left;
}
</style>
