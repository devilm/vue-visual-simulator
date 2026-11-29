<template>
  <div>
    <input
      class="form-check-input"
      type="checkbox"
      value="1"
      id="madogear_mount_checkbox"
      @change="madogearMountCheck($event)"
      :checked="$store.state.madogear_mount_checked"
    />
    <label class="form-check-label px-1" for="madogear_mount_checkbox">
      {{ $t("newMadogearMount") }}
    </label>
  </div>
</template>

<script>
import { mapMutations } from "vuex";

export default {
  name: "MadogearMountCheckbox",
  methods: {
    ...mapMutations(["SAVE_MADOGEAR_MOUNT"]),
    madogearMountCheck(event) {
      this.SAVE_MADOGEAR_MOUNT(event.target.checked);
    },
  },
};
</script>
