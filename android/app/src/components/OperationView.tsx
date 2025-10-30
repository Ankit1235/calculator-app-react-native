import React from 'react';
import { View, Text } from 'react-native';
import { useArithmeticCal } from '../context/ArthmaticeCal';
import { StyleSheet } from 'react-native';
import calcuations from '../hooks/calcuation';

type OperationViewProps = {
    isSolutionAsked: boolean;
}

const OperationView = ({ isSolutionAsked }: OperationViewProps) => {
    const { evaluateExpression } = calcuations();
    const { equation, isThemeDark } = useArithmeticCal();

    return (

        <View style={styles.equationContainer}>
            <Text style={[styles.equation, isThemeDark ? styles.darkTheme : styles.lightTheme]}>{isSolutionAsked ? evaluateExpression(equation) : equation}</Text>
        </View>
    )
}

const styles = StyleSheet.create({

    equationContainer: {
        // borderWidth: 2,
        // borderColor: "green",
        alignItems: "flex-end"

    },

    equation: {
        color: 'white',
        fontSize: 30,
        padding: 15
    },

darkTheme : {
    color : 'white'
},
lightTheme : {
    color : 'black'
}

})

export default OperationView;