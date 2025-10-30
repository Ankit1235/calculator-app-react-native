import React, { useState } from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { View } from 'react-native'
import { StyleSheet } from 'react-native'
// import { Dimensions } from 'react-native';
import { useArithmeticCal } from '../context/ArthmaticeCal';


// const screenHeight = Dimensions.get('window').height;
// const screenwidth = Dimensions.get('window').width;


type NumberButtonProps = {
    digit: string[];
    onDigitPress: (digit: string) => void;

};

const NumberButtons = ({ digit, onDigitPress }: NumberButtonProps) => {
    const { setEquation, setIsSolutionAsked, isSolutionAsked } = useArithmeticCal();
    const isOperator = (value: string): boolean => {
        return ['+', '-', '*', '/', '%', '='].includes(value);
    };

    const handleSetEquation = (str: string) => {
        if (str === "<-") {
            if (isSolutionAsked) setIsSolutionAsked(false);
            setEquation(prev => prev.slice(0, -1)); // remove last character
        } else if (str == "Clear") {
            if (isSolutionAsked) setIsSolutionAsked(false);
            setEquation("");
        } else if (str == "=") {
            setIsSolutionAsked(true);

        } else {
            if (isSolutionAsked) {
                setIsSolutionAsked(false);
                setEquation("");
            }

            setEquation(prev => prev + str); // append new character
        }


    };

    return (
        <View style={styles.numberButtonContainer}>
            <View style={styles.buttonContainer}>
                {
                    digit.map((nums: string) => (
                        <TouchableOpacity style={isOperator(nums) ? styles.operatorColor : styles.buttons} onPress={() => handleSetEquation(nums)} key={nums} >
                            <Text style={styles.buttonText}>{nums}</Text>
                        </TouchableOpacity>
                    ))
                }
            </View>
        </View >
    );
};


const styles = StyleSheet.create({
    numberButtonContainer: {
        // borderWidth: 2,
        // borderColor: 'rgba(124, 47, 17, 1)',
    },

    buttonContainer: {
        // borderWidth: 1,
        // borderColor: '#000', // black border
        borderRadius: 5,     // optional, for rounded corners
        height: 335,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',

    },

    buttons: {
        margin: "1%",
        width: "22%",
        height: 75,
        backgroundColor: "#a17944",
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 5
    },

    buttonText: {
        color: "rgba(66, 31, 31, 1)"
    },

    operatorColor: {
        backgroundColor: 'grey',
        margin: "1%",
        width: "22%",
        height: 75,
        // backgroundColor: "#a17944",
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 5
    }

});

export default NumberButtons;