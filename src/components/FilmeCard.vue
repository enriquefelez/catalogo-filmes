<template>

  <ion-card button @click="abrirDetalhes">

    <ion-card-header>

      <ion-card-title>
        {{ filme.titulo }}
      </ion-card-title>

      <ion-card-subtitle>
        {{ filme.ano }}
      </ion-card-subtitle>

    </ion-card-header>

    <ion-card-content>

      <p>
        Faixa etária: {{ filme.faixaEtaria }}
      </p>

    </ion-card-content>

  </ion-card>

</template>

<script setup lang="ts">

import {
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent
} from '@ionic/vue';

import { useRouter } from 'vue-router';

const props = defineProps({
  filme: {
    type: Object,
    required: true
  }
});

const router = useRouter();

function abrirDetalhes() {
  router.push(`/filmes/${props.filme.id}`);
}

</script>