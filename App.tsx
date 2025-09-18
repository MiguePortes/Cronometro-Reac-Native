import { StatusBar } from 'expo-status-bar';
import { useState, useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import MyButton from './components/MyButton';

export default function App() {
  const [segundos, setSegundos] = useState(0);
  const [corriendo, setCorriendo] = useState(false);
  const intervalo = useRef<NodeJS.Timeout | null>(null);

  const iniciar = () => {
    if (!corriendo) {
      intervalo.current = setInterval(() => {
        setSegundos((prev) => prev + 1);
      }, 1);
      setCorriendo(true);
    }
  };

  const pausar = () => {
    if (intervalo.current) {
      clearInterval(intervalo.current);
      intervalo.current = null;
    }
    setCorriendo(false);
  };

  const reiniciar = () => {
    if (intervalo.current) {
      clearInterval(intervalo.current);
      intervalo.current = null;
    }
    setSegundos(0);
    setCorriendo(false);
  };

  const horas = Math.floor(segundos / 3600);
  const minutos = Math.floor((segundos % 3600) / 60);
  const seg = segundos % 60;
 

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Miguel Ignacio GP</Text>
      <StatusBar style="auto" />

      <Text style={styles.numeroPrincipal}>
        {String(horas).padStart(2, '0')}:
        {String(minutos).padStart(2, '0')}:
        {String(seg).padStart(2, '0')}
      </Text>

      {corriendo
        ? <MyButton label="Pausar" position="left" onPress={pausar} />
        : <MyButton label="Iniciar" position="left" onPress={iniciar} onLongPress={reiniciar} />
      }


      <MyButton label="Reiniciar" position="right" onPress={reiniciar} />
    </View>
  );
}

const styles = StyleSheet.create({
  titulo: {
    color: '#ffffffec',
    fontSize: 40,
    fontWeight: '400',
  },
  container: {
    flex: 1,
    backgroundColor: '#00007b',
    alignItems: 'center',
    justifyContent: 'center',
  },
  numeroPrincipal: {
    color: '#ffffffec',
    fontSize: 80,
    fontWeight: '600',
    marginVertical: 20,
  },
});
