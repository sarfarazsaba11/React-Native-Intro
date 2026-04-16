import React from 'react'

import {View,Text, StyleSheet} from 'react-native'

function Day1(){

return (
    <View>
        <Text style={styles.text}>
            Hello World !
        </Text>
    </View>
    
)


}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  text:{
    fontSize:20,
    padding:5,
    margin:4,
    backgroundColor:"red",
    textAlign:"center",
    fontStyle:"italic"
  }
});

export default Day1;
