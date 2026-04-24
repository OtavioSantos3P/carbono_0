import { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  Image, 
  TouchableOpacity, 
  ScrollView, 
  TextInput, 
  KeyboardAvoidingView 
} from 'react-native';

export default function App() {
  // Definindo estados para os inputs :D
  const [distancia, setDistancia] = useState<string>('');
  const [consumo, setConsumo] = useState<string>('');

  // Agora para o texto de resultado
  const [resultado, setResultado] = useState<string>('');

  const verificarImpacto = () => {
    const dist = parseFloat(distancia);
    const cons = parseFloat(consumo);

    // Validação para que o usuario insira um numero
    if (isNaN(dist) || isNaN(cons) || cons <= 0) {
      setResultado('Por favor, insira valores válidos.');
      return;
    }

    // Regras de negócio 
    const emissaoCarro = (dist / cons) * 0.82;
    const emissaoOnibus = dist * 0.03;

    if (emissaoCarro > emissaoOnibus) {
      const economiza: number = emissaoCarro - emissaoOnibus;
      // Usei .toFixed(2) para não ficar um número gigante com vírgula
      setResultado(`O ônibus é mais sustentável! Você economiza ${economiza.toFixed(2)} kg de CO2.`);
    } else if (emissaoOnibus > emissaoCarro) {
      const economiza: number = emissaoOnibus - emissaoCarro;
      setResultado(`Nesse caso raro, o carro foi mais eficiente. Diferença: ${economiza.toFixed(2)} kg de CO2.`);
    } else {
      setResultado('As emissões são iguais!');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      
      {/* Logo conforme pedido na tarefa */}
      <Image 
        source={{ uri: /*' está no assets'*/ }} 
        style={styles.logo} 
      />
      
      <Text style={styles.titulo}>Calculadora de Impacto Ambiental</Text>

      <View style={styles.inputArea}>
        <Text style={styles.label}>Distância do trajeto (km):</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 10"
          keyboardType="decimal-pad"
          value={distancia}
          onChangeText={setDistancia}
        />

        <Text style={styles.label}>Consumo do Carro (km/l):</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 12"
          keyboardType="decimal-pad"
          value={consumo}
          onChangeText={setConsumo}
        />
      </View>

      <TouchableOpacity style={styles.botao} onPress={verificarImpacto}>
        <Text style={styles.textoBotao}>Verificar Impacto</Text>
      </TouchableOpacity>

      {resultado !== '' && (
        <View style={styles.resultadoBox}>
          <Text style={styles.textoResultado}>{resultado}</Text>
        </View>
      )}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 20,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#2E7D32',
  },
  inputArea: {
    width: '100%',
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    fontWeight: '600',
  },
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 20,
  },
  botao: {
    backgroundColor: '#4CAF50',
    width: '100%',
    height: 50,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
  resultadoBox: {
    marginTop: 30,
    padding: 15,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    width: '100%',
  },
  textoResultado: {
    fontSize: 16,
    textAlign: 'center',
    color: '#333',
  },
});