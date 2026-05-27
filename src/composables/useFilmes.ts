import { ref } from 'vue';

export function useFilmes() {

  const filmes = ref([
    {
      id: 1,
      titulo: 'Toy Story',
      ano: 1995,
      faixaEtaria: 'Livre',
      sinopse: 'Brinquedos ganham vida quando os humanos não estão olhando.'
    },
    {
      id: 2,
      titulo: 'Homem-Aranha',
      ano: 2002,
      faixaEtaria: '12+',
      sinopse: 'Peter Parker se transforma em um super-herói.'
    },
    {
      id: 3,
      titulo: 'Batman',
      ano: 2008,
      faixaEtaria: '16+',
      sinopse: 'Batman enfrenta o Coringa em Gotham.'
    },
    {
      id: 4,
      titulo: 'Coringa',
      ano: 2019,
      faixaEtaria: '18+',
      sinopse: 'Arthur Fleck se transforma no Coringa.'
    }
  ]);

  function buscarFilmePorId(id: number) {
    return filmes.value.find(filme => filme.id === id);
  }

  function corFaixaEtaria(faixa: string) {

    if (faixa === 'Livre') {
      return 'success';
    }

    if (faixa === '12+') {
      return 'warning';
    }

    if (faixa === '16+') {
      return 'danger';
    }

    if (faixa === '18+') {
      return 'dark';
    }

    return 'medium';
  }

  return {
    filmes,
    buscarFilmePorId,
    corFaixaEtaria
  };
}