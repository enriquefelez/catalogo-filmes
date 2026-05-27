<template>

  <ion-page>

    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>
          Detalhes do Filme
        </ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content
      class="ion-padding"
      v-if="filme"
    >

      <ion-card>

        <ion-card-header>

          <ion-card-title>
            {{ filme.titulo }}
          </ion-card-title>

          <ion-card-subtitle>
            Ano: {{ filme.ano }}
          </ion-card-subtitle>

        </ion-card-header>

        <ion-card-content>

          <p>
            {{ filme.sinopse }}
          </p>

          <p>

            <strong>Faixa Etária:</strong>

            {{ filme.faixaEtaria }}

          </p>

          <ion-button
            expand="block"
            @click="voltar"
          >
            Voltar para lista
          </ion-button>

        </ion-card-content>

      </ion-card>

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
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonButton,
  IonBadge
} from '@ionic/vue';

import { useRoute, useRouter } from 'vue-router';

import { useFilmes } from '../composables/useFilmes';

const route = useRoute();

const router = useRouter();

const {
  buscarFilmePorId,
  corFaixaEtaria
} = useFilmes();

const id = Number(route.params.id);

const filme = buscarFilmePorId(id);

function voltar() {
  router.push('/filmes');
}

</script>