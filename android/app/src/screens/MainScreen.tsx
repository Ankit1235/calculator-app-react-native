import React, { useRef } from 'react';
import { Alert, Dimensions, TouchableOpacity, Animated, View, Text, Image, StyleSheet } from 'react-native';
import NumberButtons from '../components/NumberButtons';
import OperationView from '../components/OperationView';
import { useArithmeticCal } from '../context/ArthmaticeCal';

const screenHeight = Dimensions.get('window').height;
const screenwidth = Dimensions.get('window').width;

const MainScreen = () => {
    const { isSolutionAsked, setIsThemeDark, isThemeDark } = useArithmeticCal();

    // Animated value for slide toggle
    const slideAnim = useRef(new Animated.Value(isThemeDark ? 1 : 0)).current;

    const handleThemeChange = () => {
        const toValue = isThemeDark ? 0 : 1;

        // Animate slide toggle
        Animated.timing(slideAnim, {
            toValue,
            duration: 300,
            useNativeDriver: false,
        }).start();

        // Switch theme state
        setIsThemeDark(!isThemeDark);
    };

    // Slide translation interpolation (move slide circle)
    const translateX = slideAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [2, 40], // Slide movement distance
    });

    return (
        <View style={[styles.screenMainContainer, isThemeDark ? styles.darkTheme : styles.lightTheme]}>
            <View style={styles.themeChangeButtonContainer}>
                <View style={styles.switchContainer}>
                    <TouchableOpacity style={styles.switchTrack} onPress={handleThemeChange}>
                        <Animated.View style={[isThemeDark ? styles.switchThumb : styles.switchThumbLight, { transform: [{ translateX }] }]}>
                            <Image
                                source={isThemeDark ? require('../assets/darkTheme.png') :
                                    require('../assets/iconamoon_mode-light.png')
                                }
                                style={{ width: 20, height: 20, }}
                                resizeMode="contain"
                            />
                        </Animated.View>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.screenContain}>
                <View style={styles.OperationViewContainer}>
                    <OperationView isSolutionAsked={isSolutionAsked} />
                </View>

                <View style={styles.numAndOperationButtonContainer}>
                    <View style={styles.numberButtonsComponent}>
                        <NumberButtons
                            digit={["1", "2", "3", "+", "4", "5", "6", "-", "7", "8", "9", "*", 'Clear', '0', '<-', '=']}
                            onDigitPress={(digit) => Alert.alert('Button Pressed', `You pressed: ${digit}`)}
                        />
                    </View>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    screenMainContainer: {
        flexDirection: 'column',
        justifyContent: "flex-end",
        height: screenHeight,
    },

    darkTheme: {
        backgroundColor: 'black',
    },

    lightTheme: {
        backgroundColor: 'white',
    },

    themeChangeButtonContainer: {
        height: "10%",
        padding: 10,
        justifyContent: 'space-around',
        alignItems: 'flex-end',
        bottom: '38%',
        left: '10%',
    },

    // Slide Switch styles
    switchContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        width: '50%',
       
    
    },

    switchTrack: {
        width: "60%",
        height: 30,
        borderRadius: 20,
        backgroundColor: 'gray',
        justifyContent: 'center',
        padding: 2,
    },

    switchThumb: {
        width: "60%",
        height: 26,
        borderRadius: 13,
        backgroundColor: 'white',
        position: 'absolute',
        left: 2,
        top: 2,
        alignItems: 'center',
        justifyContent: 'center',
    },

    switchThumbLight: {
        width: "60%",
        height: 26,
        borderRadius: 13,
        backgroundColor: 'white',
        position: 'absolute',
        left: 2,
        top: 2,
        alignItems: 'center',
        justifyContent: 'center',
    },

    screenContain: {},

    numAndOperationButtonContainer: {
        flexDirection: 'row',
        width: screenwidth,
        alignItems: "center",
    },

    OperationViewContainer: {},

    numberButtonsComponent: {
        flex: 4.7,
    },

    OperatorButtonsComponent: {
        flex: 1.1,
    }
});

export default MainScreen;
