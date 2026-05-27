<template>

  <ion-page>

    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>
          Catálogo de Filmes
        </ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">

      <h1>Bem-vindo!</h1>

      <p>Digite seu email:</p>

      <ion-item>
        <ion-label position="floating">
          Email
        </ion-label>

        <ion-input
          v-model="email"
          type="email"
        ></ion-input>

      </ion-item>

      <ion-button
        expand="block"
        class="ion-margin-top"
        @click="entrar"
      >
        Entrar no App
      </ion-button>

    </ion-content>

  </ion-page>

</template>

<script setup lang="ts">

import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton
} from '@ionic/vue';

import { ref } from 'vue';

import { useRouter } from 'vue-router';

const email = ref('');

const router = useRouter();

function entrar() {
  router.push('/filmes');
}

</script>