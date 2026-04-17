import React, { JSX } from 'react'

import {View, Text, StyleSheet, useColorScheme } from 'react-native'

function AppPro():JSX.Element{

    const isDarkMode = useColorScheme() === 'dark' 

    return(
       <View style={styles.container}>
        <Text style ={isDarkMode ?  styles.whiteText: styles.darkTest}>
            Hello
        </Text>
       </View>
    )

}


const styles = StyleSheet.create({


    container:{
        flex:1,
        alignItems:'center',

    }, 
    whiteText:{
        color:"#fff"
    }, 
    darkTest:{
        color:"#000000"
    }
}
)


export default AppPro