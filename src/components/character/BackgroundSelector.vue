<template>
  <div class="container-background-selector">
    <h6>{{ $t("background") }}</h6>
    <ul class="ul-background-list">
      <li
        v-for="background in backgrounds"
        :key="background.id"
        class="li-background btn btn-outline-primary"
        :class="{ active: background.id === value }"
        @click="$emit('update:modelValue', background.id)"
      >
        {{ background.id }}
      </li>
      <li class="li-background-custom">
        <label
          class="btn btn-outline-primary custom-background-button"
          :class="{ active: value === 2 }"
        >
          +
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            @change="selectCustomBackground"
          />
        </label>
      </li>
    </ul>
    <div v-if="customError" class="custom-background-error">
      {{ customError }}
    </div>
  </div>
</template>

<script>
export default {
  name: "BackgroundSelector",
  props: {
    modelValue: {
      type: Number,
      default: 0,
    },
  },
  emits: ["update:modelValue", "custom-background"],
  data() {
    return {
      customError: "",
      backgrounds: [
        { id: 0, name: "Default" },
        { id: 1, name: "Forest" },
      ],
    };
  },
  computed: {
    value() {
      return this.modelValue;
    },
  },
  methods: {
    selectCustomBackground(event) {
      const file = event.target.files && event.target.files[0];
      if (!file) {
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        this.customError = "Choose an image smaller than 5 MB.";
        event.target.value = "";
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        this.customError = "";
        this.$emit("custom-background", String(reader.result));
        event.target.value = "";
      };
      reader.onerror = () => {
        this.customError = "Could not read the selected image.";
        event.target.value = "";
      };
      reader.readAsDataURL(file);
    },
  },
  mounted() {
    this.customError = "";
  },
};
</script>

<style scoped>
.container-background-selector {
  text-align: center;
}

.ul-background-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.li-background {
  float: left;
  min-width: 36px;
  padding: 2px 8px;
  margin: 4px;
}

.li-background-custom {
  float: left;
  list-style: none;
  margin: 4px;
}

.custom-background-button {
  min-width: 36px;
  padding: 2px 8px;
  cursor: pointer;
}

.custom-background-button input {
  display: none;
}

.custom-background-error {
  clear: both;
  color: #a94442;
  font-size: 12px;
}
</style>
