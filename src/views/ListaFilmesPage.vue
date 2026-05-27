<template>

  <ion-page>

    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>
          Lista de Filmes
        </ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">

      <h2>Filmes disponíveis</h2>

      <FilmeCard
        v-for="filme in filmes"
        :key="filme.id"
        :filme="filme"
      />

    </ion-content>

  </ion-page>

</template>

<script setup lang="ts">

import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent
} from '@ionic/vue';

import FilmeCard from '../components/FilmeCard.vue';

import { useFilmes } from '../composables/useFilmes';

const { filmes } = useFilmes();

</script>