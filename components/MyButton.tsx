import { Text, Pressable, StyleSheet } from 'react-native'
interface IProps{
    label: string,
    position?: string,
    //Metodos
    onPress?: () =>void,
    onLongPress?: ()=>void,
}
export default function MyButton({label,onPress, onLongPress, position='right'}: IProps) {
  return (
    <Pressable
          style={[
            styles.floattingButton,
            (position === 'right' ? styles.positionButtonRight : styles.positionButtonLeft)
        ]}
          onPress={onPress}
          onLongPress={onLongPress}
          >
            <Text style={styles.textBtn}>{label}</Text>
    </Pressable>
  )
}
const styles = StyleSheet.create({
    floattingButton: {
      position: 'absolute',
      bottom: 50,
    //   right: 20, //a 20px del borde derecho
      backgroundColor: '#0300c2ff', //color de color
      padding: 15, // borde redondeado
      borderRadius: 15, //color de la sombra
      shadowColor: '#000000ec', //color de la sombra
      textShadowOffset: {width: 0, height: 4}, //desplazamiento de la sombra
      shadowOpacity: 0.3, //opacidad de la sombra 
      elevation: 3, //Android sombra
      shadowRadius: 4 //Difuminado de la sombra 
    },
    textBtn: {
      color: '#ffffffec',
      fontSize: 20
    },
    positionButtonRight: {
        right: 20,
    },
    positionButtonLeft: {
        left: 20,
    },

})