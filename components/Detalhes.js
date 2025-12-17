import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

const Detalhes = ({ navigation, route, itens, salvarItens }) => {
  const { item } = route.params;
  const [nomeItem, setNomeItem] = useState(item.nome);

  //Atualizar o item
  const atualizarItem = () => {
    const novosItens = itens.map((i) =>
      i === item ? { nome: nomeItem } : i
    );
    salvarItens(novosItens); //Salva a edição no AsyncStorage
    navigation.goBack();
  };

  //Deletar o item
  const deletarItem = () => {
    //Filtra a lista de itens removendo o item selecionado
    //Alternativamente há o método AsyncStorage.removeItem() que remove na chave indicada
    const novosItens = itens.filter((i) => i !== item);
    salvarItens(novosItens); //Sala a nova lista de itens no AsyncStorage
    navigation.goBack();
  };

  return (
    <View>
      <Text>Detalhes do Item</Text>
      <TextInput value={nomeItem} onChangeText={setNomeItem} />
      <Button title="Atualizar" onPress={atualizarItem} />
      <Button title="Deletar" onPress={deletarItem} />
    </View>
  );
};

export default Detalhes;