import React, { useState } from 'react';
import { View, Text, FlatList, Button, TextInput } from 'react-native';

const Lista = ({ navigation, itens, salvarItens }) => {
  //Gerenciar o novo item a ser adicionado
  const [novoItem, setNovoItem] = useState('');

  //Adicionar o novo item
  const adicionarItem = () => {
    if (novoItem.trim() !== '') {
      const novosItens = [...itens, { nome: novoItem }];
      salvarItens(novosItens); //Envia para adicionar no AsyncStorage
      setNovoItem('');
    }
  };

  return (
    <View>
      <Text>Lista de Itens</Text>
      <FlatList
        data={itens}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <Button
            title={item.nome}
            //Abre nova tela para edição/deleção
            onPress={() => navigation.navigate('Detalhes', { item })}
            color="#483d8b"
          />
        )}
      />
      <TextInput
        placeholder="Novo item"
        value={novoItem}
        onChangeText={setNovoItem}
      />
      <Button title="Adicionar" onPress={adicionarItem} />
    </View>
  );
};

export default Lista;
