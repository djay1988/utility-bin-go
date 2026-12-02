<script lang="ts">
  import { Check, Info, TriangleAlert, X } from "@lucide/svelte";
  import { dismissNotification, notifications } from "$lib/notifications.svelte";
</script>

<div class="notification-host" aria-label="Notifications">
  {#each notifications as notification (notification.id)}
    <div
      class="toast"
      class:success={notification.kind === "success"}
      class:info={notification.kind === "info"}
      class:error={notification.kind === "error"}
      role={notification.kind === "error" ? "alert" : "status"}
      aria-live={notification.kind === "error" ? "assertive" : "polite"}
    >
      <span class="toast-icon" aria-hidden="true">
        {#if notification.kind === "success"}<Check size={16} />
        {:else if notification.kind === "error"}<TriangleAlert size={16} />
        {:else}<Info size={16} />{/if}
      </span>
      <span class="toast-message">{notification.message}</span>
      <button class="toast-dismiss" type="button" aria-label="Dismiss notification" onclick={() => dismissNotification(notification.id)}>
        <X size={15} />
      </button>
    </div>
  {/each}
</div>
