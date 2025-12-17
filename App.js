import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
//Importação da biblioteca AsyncStorage
import AsyncStorage from '@react-native-async-storage/async-storage';
import Lista from './components/Lista';
import Detalhes from './components/Detalhes';

const Stack = createStackNavigator();

const App = () => {
  //Gerencia a lista de itens
  const [itens, setItens] = useState([]);

  useEffect(() => {
    carregarItens();
  }, []);

  //Carrega os itens armazenados para a tela principal
  const carregarItens = async () => {
    try {
      //Utiliza o método getItem() para carregar o objeto na chave 'itens'
      const itensArmazenados = await AsyncStorage.getItem('itens');
      if (itensArmazenados !== null) {
        setItens(JSON.parse(itensArmazenados));
      }
    } catch (error) {
      console.error('Erro ao carregar itens:', error);
    }
  };

  //Salva os novos itens na lista
  const salvarItens = async (novosItens) => {
    try {
      //Utiliza o método setItem() para configurar um novo objeto na chave 'itens'
      await AsyncStorage.setItem('itens', JSON.stringify(novosItens));
      setItens(novosItens);
    } catch (error) {
      console.error('Erro ao salvar itens:', error);
    }
  };

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Lista">
          {(props) => (
            <Lista {...props} itens={itens} salvarItens={salvarItens} />
          )}
        </Stack.Screen>
        <Stack.Screen name="Detalhes">
          {(props) => (
            <Detalhes {...props} itens={itens} salvarItens={salvarItens} />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
