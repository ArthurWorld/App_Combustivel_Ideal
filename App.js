import { useState } from 'react';
import { StyleSheet, Text, View, Image, TextInput } from 'react-native';
import BotaoApp from './src/components/BotaoApp';
import ResultCard from './src/components/ResultCard';

export default function App() {
  const [valorEtanol,onChangeValorEtanol] = useState('')
  const [valorGasolina, onChangeValorGasolina] = useState('')
  const [porcentagem, changePorcentagem] = useState(0)
  const [vantagem, changeVantagem] = useState('')

  const calcularVantagem = () => {
      changePorcentagem(Math.round(Number(valorEtanol)/Number(valorGasolina)*100)) 
      if (porcentagem > 70){
        changeVantagem('GASOLINA')
      }else{
        changeVantagem('ETANOL')
      }
    } 

  return (
    <View style={styles.container}>
      <View style={styles.viewTitulo}>
        <Text style={styles.textoTitulo}>ÁLCOOL OU GASOLINA </Text>
        <Image source={require('./assets/imagemPostoDesenho.png')} style={styles.imagemTitulo}/>
      </View>


      <View style={styles.viewPreco}>
        <Text style={styles.textValores}>Valor Etanol(R$) </Text>
          <TextInput
            style = {styles.textInputValores}
            placeholder='$$$'
            onChangeText={onChangeValorEtanol}
            value={valorEtanol}
            keyboardType="numeric"
          />
          <Text style={styles.textValores}>Valor Gasolina(R$) </Text>
          <TextInput
            style = {styles.textInputValores}
            placeholder='$$$'
            onChangeText={onChangeValorGasolina}
            value={valorGasolina}
            keyboardType="numeric"
          />
          <BotaoApp onPressFunc={calcularVantagem} text={'CALCULAR VANTAGEM!'}></BotaoApp>
      </View>
      <ResultCard vantagem={vantagem} porcentagem={porcentagem}></ResultCard>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'top',
  },

  viewTitulo:{
    alignItems: 'center',
    paddingTop: 40,
    backgroundColor: 'lightblue',
    width: '100%',
    height: '20%',
  },

  textoTitulo : {
    fontWeight: 'bold',
    fontSize: 20,
    padding: 0,
  },

  imagemTitulo: {
    width: 250,
    height: 50,
  },

  viewPreco:{
    alignItems: 'center',
    padding: 5,
    width: '100%',
    height: '40%',
  },

  textValores: {
    padding: 10,
    fontWeight: 'bold',
    fontSize: 20
  },

  textInputValores: {
    borderWidth: 1,
    height: 30,
    borderRadius: 10,
    fontWeight: 'bold',
    backgroundColor: 'white',
    padding: 5,
  }
});
