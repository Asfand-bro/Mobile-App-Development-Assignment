import {Text,Pressable,StyleSheet} from 'react-native';
export default function MenuCard({name,price,details,onPress}){
  return(
    <Pressable onPress={onPress}style={styles.card}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.price}>Rs.{price}</Text>
      <Text style={styles.details}>{details ? details:'No details yet'}</Text>
    </Pressable>
  );
}
const styles=StyleSheet.create({
  card:{
    borderWidth:1,	
    borderColor:'#d6c3ae',
    borderRadius:10,
    padding:12,
    marginBottom:10,
    backgroundColor:'#fffdf9',
  },
  name:{
    fontSize:17,
    fontWeight:'bold',
    color:'#2c1e16',
  },
  price:{
    fontSize:15,
    fontWeight:'600',
    color:'#9c4a1a',
    marginTop:2,
  },
  details:{
    fontSize:13,
    color:'#6e5849',
    marginTop:4,
  },
});