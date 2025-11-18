<template>
  <div class="gallery-section pa-6">
    <v-row>
      <v-col cols="12" class="text-center mb-8">
        <h2 class="section-title text-h3 font-weight-bold text-primary mb-4">
          Photo Gallery
        </h2>
        <p class="section-subtitle text-h6 text-grey-darken-1">
          Explore the breathtaking beauty of Nepal through our curated
          collection of stunning photographs
        </p>
      </v-col>
    </v-row>

    <!-- Category Filters -->
    <v-row class="mb-8">
      <v-col cols="12" class="text-center">
        <div class="filter-buttons">
          <v-chip
            v-for="category in categories"
            :key="category"
            :class="['filter-chip', { active: selectedCategory === category }]"
            :color="selectedCategory === category ? 'primary' : 'default'"
            variant="flat"
            size="large"
            @click="filterByCategory(category)"
          >
            {{ category }}
          </v-chip>
        </div>
      </v-col>
    </v-row>

    <!-- Image Grid with Masonry Layout -->
    <div class="gallery-masonry">
      <div
        v-for="(image, index) in filteredImages"
        :key="image.id"
        class="gallery-item-wrapper"
        :style="{ height: getMasonryHeight(index) }"
      >
        <div
          class="gallery-item"
          @click="openLightbox(image)"
          :style="{ height: getMasonryHeight(index) }"
        >
          <v-img
            :src="image.src"
            :alt="image.alt"
            cover
            class="gallery-image"
            :lazy-src="image.thumbnail"
          >
            <template v-slot:placeholder>
              <div class="d-flex align-center justify-center fill-height">
                <v-progress-circular
                  color="primary"
                  indeterminate
                ></v-progress-circular>
              </div>
            </template>
            <div class="image-overlay">
              <div class="overlay-content">
                <v-icon color="white" size="48">mdi-magnify-plus</v-icon>
                <p class="text-h6 font-weight-bold text-white mt-2">
                  {{ image.title }}
                </p>
                <p class="text-body-2 text-white">{{ image.category }}</p>
              </div>
            </div>
          </v-img>
        </div>
      </div>
    </div>

    <!-- Lightbox Dialog -->
    <v-dialog
      v-model="lightboxOpen"
      class="lightbox-dialog"
      content-class="lightbox-dialog-content"
    >
      <div v-if="selectedImage" class="lightbox-container">
        <v-btn
          icon
          variant="text"
          class="lightbox-close-btn"
          @click="closeLightbox"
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
  </div>
</template>

<script>
export default {
  name: "Gallery",
  data() {
    return {
      selectedCategory: "ALL",
      lightboxOpen: false,
      selectedImage: null,
      categories: [
        "ALL",
        "TREKKING",
        "CULTURE",
        "NATURE",
        "WILDLIFE",
        "MOUNTAINS",
        "MEDITATION",
        "YOGA",
        "LIFESTYLE",
      ],
      images: [
        {
          id: 1,
          src: "https://as2.ftcdn.net/jpg/15/11/03/01/1000_F_1511030100_gKcNAmzJ3rT3p9vEo1lFL4v6iUUedABs.webp",
          thumbnail:
            "https://as2.ftcdn.net/jpg/15/11/03/01/1000_F_1511030100_gKcNAmzJ3rT3p9vEo1lFL4v6iUUedABs.webp",
          alt: "Mountain trekking",
          title: "Manaslu Circuit Trek",
          category: "TREKKING",
          description:
            "A stunning view from the Manaslu Circuit Trek showing the majestic Himalayan peaks.",
        },
        {
          id: 2,
          src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Annapurna Base Camp",
          title: "Annapurna Base Camp",
          category: "TREKKING",
          description:
            "The breathtaking Annapurna Base Camp surrounded by snow-capped peaks.",
        },
        {
          id: 3,
          src: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Buddhist monastery",
          title: "Ancient Monastery",
          category: "CULTURE",
          description:
            "A serene Buddhist monastery nestled in the mountains of Nepal.",
        },
        {
          id: 4,
          src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Himalayan landscape",
          title: "Himalayan Vista",
          category: "NATURE",
          description:
            "A panoramic view of the Himalayan mountain range at sunrise.",
        },
        {
          id: 5,
          src: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Wildlife in Nepal",
          title: "Chitwan Wildlife",
          category: "WILDLIFE",
          description:
            "One-horned rhinoceros in Chitwan National Park, a UNESCO World Heritage site.",
        },
        {
          id: 6,
          src: "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Mount Everest",
          title: "Mount Everest",
          category: "MOUNTAINS",
          description:
            "The world's highest peak, Mount Everest, standing tall at 8,848 meters.",
        },
        {
          id: 7,
          src: "https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Traditional Nepali village",
          title: "Traditional Village",
          category: "CULTURE",
          description:
            "A traditional Nepali village showcasing local architecture and lifestyle.",
        },
        {
          id: 8,
          src: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Mountain lake",
          title: "Alpine Lake",
          category: "NATURE",
          description:
            "A pristine alpine lake reflecting the surrounding mountain peaks.",
        },
        {
          id: 9,
          src: "https://www.magicalnepal.com/wp-content/uploads/2023/03/Langtang-valley-trek.jpeg",
          thumbnail:
            "https://www.magicalnepal.com/wp-content/uploads/2023/03/Langtang-valley-trek.jpeg",
          alt: "Langtang Valley",
          title: "Langtang Valley Trek",
          category: "TREKKING",
          description:
            "The beautiful Langtang Valley with its lush forests and mountain views.",
        },
        {
          id: 10,
          src: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Snow leopard",
          title: "Wildlife Safari",
          category: "WILDLIFE",
          description:
            "Rare wildlife sightings in the remote regions of Nepal.",
        },
        {
          id: 11,
          src: "https://media.gettyimages.com/id/108127910/photo/silhouette-of-mountain-hiker-in-nepal-valley.jpg?s=612x612&w=0&k=20&c=0wAP2h5Ou0HCa0I8nCaQCX52Xi8tA4-_sfzrJrPPpW4=",
          thumbnail:
            "https://media.gettyimages.com/id/108127910/photo/silhouette-of-mountain-hiker-in-nepal-valley.jpg?s=612x612&w=0&k=20&c=0wAP2h5Ou0HCa0I8nCaQCX52Xi8tA4-_sfzrJrPPpW4=",
          alt: "Mountain peak",
          title: "Dhaulagiri Range",
          category: "MOUNTAINS",
          description:
            "The Dhaulagiri mountain range, one of the most challenging peaks in the world.",
        },
        {
          id: 12,
          src: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Prayer flags",
          title: "Prayer Flags",
          category: "CULTURE",
          description:
            "Colorful prayer flags fluttering in the mountain breeze, a symbol of peace and spirituality.",
        },
        // Culture Images
        {
          id: 13,
          src: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Boudhanath Stupa",
          title: "Boudhanath Stupa",
          category: "CULTURE",
          description:
            "The magnificent Boudhanath Stupa, one of the largest spherical stupas in Nepal.",
        },
        {
          id: 14,
          src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Pashupatinath Temple",
          title: "Pashupatinath Temple",
          category: "CULTURE",
          description:
            "Sacred Hindu temple dedicated to Lord Shiva, a UNESCO World Heritage site.",
        },
        {
          id: 15,
          src: "https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Durbar Square",
          title: "Kathmandu Durbar Square",
          category: "CULTURE",
          description:
            "Historic royal palace complex showcasing Newari architecture.",
        },
        {
          id: 16,
          src: "https://thumbs.dreamstime.com/b/kitchen-nepal-nepali-woman-cooking-local-food-traditional-annapurna-circuit-96904797.jpg",
          thumbnail:
            "https://thumbs.dreamstime.com/b/kitchen-nepal-nepali-woman-cooking-local-food-traditional-annapurna-circuit-96904797.jpg",
          alt: "Traditional Newari architecture",
          title: "Newari Architecture",
          category: "CULTURE",
          description:
            "Intricate wood carvings and traditional Newari buildings in Patan.",
        },
        {
          id: 17,
          src: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Holi festival",
          title: "Holi Festival Celebration",
          category: "CULTURE",
          description:
            "Vibrant Holi festival celebrations with colors and joy in Kathmandu.",
        },
        {
          id: 18,
          src: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Buddhist monks",
          title: "Buddhist Monks",
          category: "CULTURE",
          description:
            "Buddhist monks in traditional robes performing rituals.",
        },
        {
          id: 19,
          src: "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Swayambhunath",
          title: "Swayambhunath Stupa",
          category: "CULTURE",
          description:
            "The ancient Swayambhunath Stupa, also known as the Monkey Temple.",
        },
        {
          id: 20,
          src: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Traditional dance",
          title: "Traditional Nepali Dance",
          category: "CULTURE",
          description:
            "Colorful traditional dance performances during festivals.",
        },
        // Trekking Images
        {
          id: 21,
          src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Everest Base Camp",
          title: "Everest Base Camp Trek",
          category: "TREKKING",
          description:
            "The iconic trek to Everest Base Camp, the gateway to the world's highest peak.",
        },
        {
          id: 22,
          src: "https://www.himalayastrek.com/public/uploads/Annapurnatrek.jpg2143238094jpg",
          thumbnail:
            "https://www.himalayastrek.com/public/uploads/Annapurnatrek.jpg2143238094jpg",
          alt: "Annapurna Circuit",
          title: "Annapurna Circuit Trek",
          category: "TREKKING",
          description:
            "The classic Annapurna Circuit offering diverse landscapes and cultures.",
        },
        {
          id: 23,
          src: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Gokyo Lakes",
          title: "Gokyo Lakes Trek",
          category: "TREKKING",
          description:
            "Crystal-clear turquoise lakes at high altitude in the Everest region.",
        },
        {
          id: 24,
          src: "https://highlandexpeditions.com/wp-content/uploads/2024/08/mustang-trek-1.jpg.webp",
          thumbnail:
            "https://highlandexpeditions.com/wp-content/uploads/2024/08/mustang-trek-1.jpg.webp",
          alt: "Upper Mustang",
          title: "Upper Mustang Trek",
          category: "TREKKING",
          description:
            "The forbidden kingdom of Mustang with its unique Tibetan culture.",
        },
        {
          id: 25,
          src: "https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Poon Hill",
          title: "Poon Hill Sunrise",
          category: "TREKKING",
          description:
            "Spectacular sunrise view from Poon Hill overlooking the Annapurna range.",
        },
        {
          id: 26,
          src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Trekking trail",
          title: "Mountain Trail",
          category: "TREKKING",
          description: "Scenic trekking trail through rhododendron forests.",
        },
        {
          id: 27,
          src: "https://worldexpeditions.com/croppedimages/Marketing-Images/World-Ex/Interior-of-Himalayan-View-Hotel-and-Restaurant_-Yak-Kharka-464701-1100px.jpg?1554775534",
          thumbnail:
            "https://worldexpeditions.com/croppedimages/Marketing-Images/World-Ex/Interior-of-Himalayan-View-Hotel-and-Restaurant_-Yak-Kharka-464701-1100px.jpg?1554775534",
          alt: "Tea house",
          title: "Mountain Tea House",
          category: "TREKKING",
          description:
            "Cozy tea houses along the trekking routes offering warm hospitality.",
        },
        {
          id: 28,
          src: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Suspension bridge",
          title: "Suspension Bridge",
          category: "TREKKING",
          description:
            "Colorful suspension bridges crossing deep valleys in the Himalayas.",
        },
        {
          id: 29,
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpeZwtE0X2TxxvoUrFEkI8nUlnzdQ7Y1SAEQ&s",
          thumbnail:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpeZwtE0X2TxxvoUrFEkI8nUlnzdQ7Y1SAEQ&s",
          alt: "Kala Patthar",
          title: "Kala Patthar Viewpoint",
          category: "TREKKING",
          description:
            "The famous Kala Patthar offering the best view of Mount Everest.",
        },
        {
          id: 30,
          src: "https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Trekking group",
          title: "Trekking Adventure",
          category: "TREKKING",
          description:
            "Group of trekkers enjoying the mountain journey together.",
        },
        // Lifestyle Images
        {
          id: 31,
          src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Local market",
          title: "Local Market",
          category: "LIFESTYLE",
          description:
            "Bustling local markets with fresh produce and traditional goods.",
        },
        {
          id: 32,
          src: "https://missionhimalayatreks.com/wp-content/uploads/2024/02/Kyanjin-Nepal-Mountain-Village-in-Langtang.webp",
          thumbnail:
            "https://missionhimalayatreks.com/wp-content/uploads/2024/02/Kyanjin-Nepal-Mountain-Village-in-Langtang.webp",
          alt: "Village life",
          title: "Mountain Village Life",
          category: "LIFESTYLE",
          description: "Daily life in traditional mountain villages of Nepal.",
        },
        {
          id: 33,
          src: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Traditional farming",
          title: "Terraced Farming",
          category: "LIFESTYLE",
          description:
            "Beautiful terraced fields showcasing traditional farming methods.",
        },
        {
          id: 34,
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkTjmIxu7JcNNnL78etAIVjuECgBJPVMtKuw&s",
          thumbnail:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkTjmIxu7JcNNnL78etAIVjuECgBJPVMtKuw&s",
          alt: "Street vendors",
          title: "Street Vendors",
          category: "LIFESTYLE",
          description:
            "Colorful street vendors selling local handicrafts and souvenirs.",
        },
        {
          id: 35,
          src: "https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Local children",
          title: "Smiling Children",
          category: "LIFESTYLE",
          description: "Happy children playing in the mountain villages.",
        },
        {
          id: 36,
          src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Traditional clothing",
          title: "Traditional Attire",
          category: "LIFESTYLE",
          description: "People wearing beautiful traditional Nepali clothing.",
        },
        {
          id: 37,
          src: "https://thumbs.dreamstime.com/b/kitchen-nepal-nepali-woman-cooking-local-food-traditional-annapurna-circuit-96904797.jpg",
          thumbnail:
            "https://thumbs.dreamstime.com/b/kitchen-nepal-nepali-woman-cooking-local-food-traditional-annapurna-circuit-96904797.jpg",
          alt: "Cooking",
          title: "Traditional Cooking",
          category: "LIFESTYLE",
          description: "Traditional Nepali cooking methods and local cuisine.",
        },
        {
          id: 38,
          src: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Handicrafts",
          title: "Local Handicrafts",
          category: "LIFESTYLE",
          description: "Artisans creating beautiful traditional handicrafts.",
        },
        // Meditation Images
        {
          id: 39,
          src: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Meditation",
          title: "Mountain Meditation",
          category: "MEDITATION",
          description: "Peaceful meditation practice with Himalayan backdrop.",
        },
        {
          id: 40,
          src: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Meditation retreat",
          title: "Meditation Retreat",
          category: "MEDITATION",
          description: "Serene meditation retreat in the mountains of Nepal.",
        },
        {
          id: 41,
          src: "https://www.greatnepaltreks.com/wp-content/uploads/2023/03/Meditation.jpeg",
          thumbnail:
            "https://www.greatnepaltreks.com/wp-content/uploads/2023/03/Meditation.jpeg",
          alt: "Buddhist meditation",
          title: "Buddhist Meditation",
          category: "MEDITATION",
          description:
            "Traditional Buddhist meditation practices in monasteries.",
        },
        {
          id: 42,
          src: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Spiritual practice",
          title: "Spiritual Practice",
          category: "MEDITATION",
          description: "Deep spiritual meditation in natural settings.",
        },
        {
          id: 43,
          src: "https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Meditation hall",
          title: "Meditation Hall",
          category: "MEDITATION",
          description: "Peaceful meditation hall in a mountain retreat center.",
        },
        {
          id: 44,
          src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Mindfulness",
          title: "Mindfulness Practice",
          category: "MEDITATION",
          description: "Mindfulness meditation surrounded by nature.",
        },
        // Yoga Images
        {
          id: 45,
          src: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Yoga practice",
          title: "Mountain Yoga",
          category: "YOGA",
          description: "Yoga practice with breathtaking mountain views.",
        },
        {
          id: 46,
          src: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Yoga retreat",
          title: "Yoga Retreat",
          category: "YOGA",
          description: "Serene yoga retreat in the Himalayas.",
        },
        {
          id: 47,
          src: "https://blonholiday.wordpress.com/wp-content/uploads/2020/03/11270494_310681432465735_6472295997710942707_o.jpg?w=720&h=426&crop=1",
          thumbnail:
            "https://blonholiday.wordpress.com/wp-content/uploads/2020/03/11270494_310681432465735_6472295997710942707_o.jpg?w=720&h=426&crop=1",
          alt: "Sunrise yoga",
          title: "Sunrise Yoga",
          category: "YOGA",
          description: "Early morning yoga session at sunrise.",
        },
        {
          id: 48,
          src: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Yoga class",
          title: "Yoga Class",
          category: "YOGA",
          description: "Group yoga class in a beautiful natural setting.",
        },
        {
          id: 49,
          src: "https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Yoga poses",
          title: "Yoga Poses",
          category: "YOGA",
          description: "Traditional yoga asanas practiced in nature.",
        },
        {
          id: 50,
          src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Yoga studio",
          title: "Yoga Studio",
          category: "YOGA",
          description: "Peaceful yoga studio with mountain views.",
        },
        // Wildlife Images
        {
          id: 51,
          src: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "One-horned rhino",
          title: "One-Horned Rhinoceros",
          category: "WILDLIFE",
          description:
            "The rare one-horned rhinoceros in Chitwan National Park.",
        },
        {
          id: 52,
          src: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Bengal tiger",
          title: "Bengal Tiger",
          category: "WILDLIFE",
          description: "Majestic Bengal tiger in its natural habitat.",
        },
        {
          id: 53,
          src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Elephant",
          title: "Asian Elephant",
          category: "WILDLIFE",
          description: "Asian elephants in Chitwan National Park.",
        },
        {
          id: 54,
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRl5RIWHDWE5i5wL5lm5MFEvwVOJYtMWx8QiA&s",
          thumbnail:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRl5RIWHDWE5i5wL5lm5MFEvwVOJYtMWx8QiA&s",
          alt: "Red panda",
          title: "Red Panda",
          category: "WILDLIFE",
          description: "The adorable red panda, native to the Himalayas.",
        },
        {
          id: 55,
          src: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Snow leopard",
          title: "Snow Leopard",
          category: "WILDLIFE",
          description: "Elusive snow leopard in the high Himalayas.",
        },
        {
          id: 56,
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiStfJHcUJD1C0sp-LDJScyX1al3dP2ET9sw&s",
          thumbnail:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiStfJHcUJD1C0sp-LDJScyX1al3dP2ET9sw&s",
          alt: "Bird watching",
          title: "Bird Watching",
          category: "WILDLIFE",
          description: "Diverse bird species in Nepal's national parks.",
        },
        {
          id: 57,
          src: "https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Gharial",
          title: "Gharial Crocodile",
          category: "WILDLIFE",
          description: "The critically endangered Gharial in Chitwan.",
        },
        {
          id: 58,
          src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Wild boar",
          title: "Wild Boar",
          category: "WILDLIFE",
          description: "Wild boar in the forests of Nepal.",
        },
        // More Nature and Mountains
        {
          id: 59,
          src: "https://www.basecamphike.com/wp-content/uploads/2020/10/sunrise-sunset-tour-nepal.jpg",
          thumbnail:
            "https://www.basecamphike.com/wp-content/uploads/2020/10/sunrise-sunset-tour-nepal.jpg",
          alt: "Mountain sunrise",
          title: "Mountain Sunrise",
          category: "NATURE",
          description: "Breathtaking sunrise over the Himalayan peaks.",
        },
        {
          id: 60,
          src: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Rhododendron",
          title: "Rhododendron Forest",
          category: "NATURE",
          description: "Vibrant rhododendron forests in spring bloom.",
        },
        {
          id: 61,
          src: "https://www.insidehimalayas.com/wp-content/uploads/2016/04/nepal-everest-1.jpg",
          thumbnail:
            "https://www.insidehimalayas.com/wp-content/uploads/2016/04/nepal-everest-1.jpg",
          alt: "Mountain range",
          title: "Himalayan Range",
          category: "MOUNTAINS",
          description:
            "Panoramic view of the majestic Himalayan mountain range.",
        },
        {
          id: 62,
          src: "https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Waterfall",
          title: "Mountain Waterfall",
          category: "NATURE",
          description: "Beautiful cascading waterfalls in the mountains.",
        },
        {
          id: 63,
          src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Annapurna",
          title: "Annapurna Massif",
          category: "MOUNTAINS",
          description: "The stunning Annapurna massif at golden hour.",
        },
        {
          id: 64,
          src: "https://media.nepaltrekadventures.com/uploads/img/chola-pass-snowcapped.webp",
          thumbnail:
            "https://media.nepaltrekadventures.com/uploads/img/chola-pass-snowcapped.webp",
          alt: "Mountain pass",
          title: "High Mountain Pass",
          category: "TREKKING",
          description: "Crossing high mountain passes on challenging treks.",
        },
        {
          id: 65,
          src: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Traditional festival",
          title: "Dashain Festival",
          category: "CULTURE",
          description: "The grand Dashain festival celebrations in Nepal.",
        },
        {
          id: 66,
          src: "https://happymountainnepal.com/wp-content/uploads/2025/10/tihar-festival-in-Nepal.jpg",
          thumbnail:
            "https://happymountainnepal.com/wp-content/uploads/2025/10/tihar-festival-in-Nepal.jpg",
          alt: "Tihar festival",
          title: "Tihar Festival",
          category: "CULTURE",
          description:
            "The festival of lights, Tihar, celebrated with diyas and rangoli.",
        },
        {
          id: 67,
          src: "https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Yoga session",
          title: "Outdoor Yoga",
          category: "YOGA",
          description: "Yoga practice in the open air with mountain views.",
        },
        {
          id: 68,
          src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Meditation session",
          title: "Group Meditation",
          category: "MEDITATION",
          description: "Group meditation session in a peaceful setting.",
        },
        {
          id: 69,
          src: "https://clubmahindra.gumlet.io/blog/media/section_images/culinaryjo-9bb2dc0a2e3a670.jpg?w=376&dpr=2.6",
          thumbnail:
            "https://clubmahindra.gumlet.io/blog/media/section_images/culinaryjo-9bb2dc0a2e3a670.jpg?w=376&dpr=2.6",
          alt: "Local cuisine",
          title: "Nepali Cuisine",
          category: "LIFESTYLE",
          description: "Delicious traditional Nepali dishes and momos.",
        },
        {
          id: 70,
          src: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Mountain sunset",
          title: "Mountain Sunset",
          category: "NATURE",
          description: "Stunning sunset painting the mountains in golden hues.",
        },
        {
          id: 71,
          src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJ6Zux5v0KZEtngoJ7ACHkHPnBLOlNxmrUNw&s",
          thumbnail:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJ6Zux5v0KZEtngoJ7ACHkHPnBLOlNxmrUNw&s",
          alt: "Makalu",
          title: "Makalu Peak",
          category: "MOUNTAINS",
          description: "The fifth highest mountain in the world, Makalu.",
        },
        {
          id: 72,
          src: "https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
          thumbnail:
            "https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
          alt: "Wildlife safari",
          title: "Jungle Safari",
          category: "WILDLIFE",
          description: "Exciting jungle safari in Chitwan National Park.",
        },
      ],
    };
  },
  computed: {
    filteredImages() {
      if (this.selectedCategory === "ALL") {
        return this.images;
      }
      return this.images.filter(
        (image) => image.category === this.selectedCategory
      );
    },
  },
  methods: {
    filterByCategory(category) {
      this.selectedCategory = category;
    },
    openLightbox(image) {
      this.selectedImage = image;
      this.lightboxOpen = true;
    },
    closeLightbox() {
      this.lightboxOpen = false;
      this.selectedImage = null;
    },
    getMasonryHeight(index) {
      // Create varying heights for masonry layout
      // Pattern creates visual interest with different sized images
      const heightPattern = [
        "380px", // Tall
        "280px", // Short
        "350px", // Medium
        "320px", // Medium-short
        "400px", // Very tall
        "300px", // Short-medium
        "360px", // Medium-tall
        "340px", // Medium
        "290px", // Short
        "370px", // Tall
        "310px", // Short-medium
        "390px", // Very tall
      ];
      return heightPattern[index % heightPattern.length];
    },
  },
};
</script>

<style scoped>
.gallery-section {
  background-color: #fafafa;
}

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

.filter-buttons {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}

.filter-chip {
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 500;
  padding: 8px 24px;
}

.filter-chip:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.filter-chip.active {
  font-weight: 700;
}

.gallery-masonry {
  column-count: 4;
  column-gap: 16px;
  padding: 0;
  margin: 0 auto;
  max-width: 1400px;
}

.gallery-item-wrapper {
  position: relative;
  width: 100%;
  margin-bottom: 0;
  break-inside: avoid;
  display: inline-block;
  padding: 0;
  page-break-inside: avoid;
}

.gallery-item {
  position: relative;
  overflow: hidden;
  border-radius: 12px;
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  width: 100%;
  height: 100%;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  margin: 0;
  display: block;
}

.gallery-item:hover {
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.2);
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

@media (max-width: 1200px) {
  .gallery-masonry {
    column-count: 3;
    column-gap: 14px;
  }
}

@media (max-width: 960px) {
  .gallery-masonry {
    column-count: 2;
    column-gap: 12px;
  }
}

@media (max-width: 600px) {
  .gallery-masonry {
    column-count: 1;
    column-gap: 0;
  }

  .filter-chip {
    padding: 6px 16px;
    font-size: 0.875rem;
  }
}
</style>
