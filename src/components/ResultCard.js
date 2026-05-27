import { StyleSheet , Text} from "react-native";
import { View } from "react-native-web";


const ResultCard = ({vantagem, porcentagem}) => {

    return(
    <View style = {styles.viewPrincipal}>
            <Text style = {styles.resultText}>ABASTEÇA COM:{vantagem}</Text>
            <Text style = {styles.resultText}>A Etanol está custando {porcentagem}% da Gasolina</Text>
    </View>
    )
}

const styles = StyleSheet.create({
    viewPrincipal: {
        padding: 10,
        backgroundColor: 'lightblue',
        width: '100%',
        height: '40%',
    },

    resultText: {
        fontSize: 15,
        fontWeight: 'bold',
    },
})



export default ResultCard;