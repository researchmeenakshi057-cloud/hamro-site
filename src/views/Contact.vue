<template>
  <div class="contact-page">
    <v-container fluid class="pa-0">
      <v-row no-gutters>
        <!-- Full Width Image Background Section -->
        <v-col cols="12" class="contact-hero-section">
          <div class="hero-content-wrapper">
            <!-- Left Side Content -->
            <div class="hero-content">
              <h1 class="text-h3 font-weight-bold mb-4 text-white">
                You Have Questions,<br />We Have Answers
              </h1>
              <p class="text-h6 mb-12 text-white hero-description">
                Discover experiences you won't find anywhere else — thoughtfully
                designed to immerse you in the heart of the destination. Soulful
                stories waiting to be lived.
              </p>

              <!-- Contact Information Block -->
              <v-card class="contact-info-card" elevation="12">
                <v-card-text class="pa-6">
                  <div class="mb-4">
                    <h3 class="text-h6 font-weight-bold mb-2 text-white">
                      Nepal Travel Tours
                    </h3>
                    <p class="text-body-2 text-grey-lighten-2 mb-1">
                      123 Thamel Street
                    </p>
                    <p class="text-body-2 text-grey-lighten-2 mb-1">
                      Kathmandu, Nepal 44600
                    </p>
                    <p class="text-body-2 text-grey-lighten-2">
                      Monday-Sunday | 08:00-20:00 (local time)
                    </p>
                  </div>

                  <v-divider class="my-4" color="grey-darken-1"></v-divider>

                  <div>
                    <p class="text-body-2 text-grey-lighten-2 mb-2">Email</p>
                    <a
                      href="mailto:info@nepaltraveltours.com"
                      class="text-body-1 text-white text-decoration-none"
                    >
                      info@nepaltraveltours.com
                    </a>
                  </div>
                </v-card-text>
              </v-card>
            </div>

            <!-- Right Side Form -->
            <div class="form-wrapper">
              <div class="form-container pa-8">
                <h2 class="text-h5 font-weight-bold mb-2">Tell Us What You Need</h2>
                <p class="text-body-1 text-grey-darken-1 mb-8">
                  Our team will contact you as soon as possible after you submit your information.
                </p>

                <v-form ref="form" v-model="valid">
                  <v-row>
                    <v-col cols="12" md="6" class="pb-0">
                      <v-text-field
                        v-model="form.firstName"
                        label="First Name"
                        variant="outlined"
                        :rules="[rules.required]"
                        density="compact"
                        required
                      ></v-text-field>
                    </v-col>
                    <v-col cols="12" md="6">
                      <v-text-field
                        v-model="form.lastName"
                        label="Last Name"
                        variant="outlined"
                        :rules="[rules.required]"
                        density="compact"
                        required
                      ></v-text-field>
                    </v-col>
                  </v-row>

                  <v-row>
                    <v-col cols="12" md="6">
                      <v-text-field
                        v-model="form.country"
                        label="Country"
                        variant="outlined"
                        :rules="[rules.required]"
                        density="compact"
                        required
                      ></v-text-field>
                    </v-col>
                    <v-col cols="12" md="6">
                      <v-text-field
                        v-model="form.phone"
                        label="Phone Number"
                        variant="outlined"
                        :rules="[rules.required, rules.phone]"
                        density="compact"
                        required
                      ></v-text-field>
                    </v-col>
                  </v-row>

                  <v-row>
                    <v-col cols="12">
                      <v-text-field
                        v-model="form.email"
                        label="Email Address"
                        type="email"
                        variant="outlined"
                        density="compact"
                        :rules="[rules.required, rules.email]"
                        required
                      ></v-text-field>
                    </v-col>
                  </v-row>
                  <v-textarea
                    v-model="form.message"
                    label="Message"
                    variant="outlined"
                    rows="6"
                    :rules="[rules.required]"
                    required
                    class="mb-0"
                  ></v-textarea>
                  <v-btn
                    color="primary"
                    size="large"
                    variant="elevated"
                    block
                    @click="submitForm"
                    :disabled="!valid || !selectedInquiry"
                  >
                    Submit
                  </v-btn>
                </v-form>
              </div>
            </div>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
export default {
  name: "Contact",
  data() {
    return {
      valid: false,
      selectedInquiry: "General",
      inquiryTypes: ["Booking", "General", "Wedding", "Corporate", "Others"],
      form: {
        firstName: "",
        lastName: "",
        country: "",
        phone: "",
        email: "",
        message: "",
        newsletter: false,
      },
      rules: {
        required: (value) => !!value || "This field is required",
        email: (value) => {
          const pattern =
            /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
          return pattern.test(value) || "Invalid email address";
        },
        phone: (value) => {
          const pattern = /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/;
          return pattern.test(value) || "Invalid phone number";
        },
      },
    };
  },
  methods: {
    submitForm() {
      if (this.$refs.form.validate()) {
        // Here you would typically send the form data to a backend API
        console.log("Form submitted:", {
          ...this.form,
          inquiryType: this.selectedInquiry,
        });

        // Show success message
        alert("Thank you for your inquiry! We'll get back to you soon.");

        // Reset form
        this.$refs.form.reset();
        this.selectedInquiry = "General";
      }
    },
  },
};
</script>

<style scoped>
.contact-page {
  min-height: 100vh;
}

.contact-hero-section {
  position: relative;
  min-height: 100vh;
  background: linear-gradient(
      rgba(0, 0, 0, 0.4),
      rgba(0, 0, 0, 0.6)
    ),
    url("https://www.insidehimalayas.com/wp-content/uploads/2016/04/nepal-everest-1.jpg");
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
}

.hero-content-wrapper {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 80px 60px;
  max-width: 1400px;
  margin: 0 auto;
}

.hero-content {
  flex: 1;
  max-width: 600px;
  z-index: 1;
}

.hero-description {
  line-height: 1.8;
  opacity: 0.95;
}

.contact-info-card {
  background: rgba(30, 30, 30, 0.95) !important;
  backdrop-filter: blur(10px);
  margin-top: 40px;
}

.form-wrapper {
  flex: 1;
  max-width: 600px;
  margin-left: auto;
  z-index: 2;
}

.form-container {
  background: white;
  border-radius: 8px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
}

.inquiry-chip {
  cursor: pointer;
  transition: all 0.3s ease;
}

.inquiry-chip:hover {
  transform: translateY(-2px);
}

.gap-2 {
  gap: 8px;
}

@media (max-width: 960px) {
  .hero-content-wrapper {
    flex-direction: column;
    padding: 40px 20px;
    gap: 40px;
  }

  .hero-content {
    max-width: 100%;
  }

  .form-wrapper {
    max-width: 100%;
    margin-left: 0;
  }

  .contact-hero-section {
    background-attachment: scroll;
  }
}
</style>
