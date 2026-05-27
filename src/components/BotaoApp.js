import { TouchableHighlight, StyleSheet , Text} from "react-native";
import { View } from "react-native-web";


const BotaoApp = ({onPressFunc , text}) => {

    return(
    <View style = {styles.viewPrincipal}>
        <TouchableHighlight onPress={onPressFunc} style={styles.touchableStyle}  underlayColor={'#4fa7ff'}>
            <Text style = {styles.buttonText}>{text}</Text>
        </TouchableHighlight>
    </View>
    )
}

const styles = StyleSheet.create({
    viewPrincipal: {
        padding: 10,
    },


    touchableStyle: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 5,
        backgroundColor: 'lightblue',
        height: 40,
        borderRadius: 10,
    },

    buttonText: {
        fontSize: 20,
        fontWeight: 'bold',
    },
})



export default BotaoApp;