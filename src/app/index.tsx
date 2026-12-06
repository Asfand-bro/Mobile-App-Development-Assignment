import {useState} from 'react';
import {View,Text,FlatList,StyleSheet,Button} from 'react-native';
import MenuCard from '@/components/MenuCard';

export default function MyCafe() {
  const [count,setCount]=useState(0);
  const [total,setTotal]=useState(0);
  const menu=[
    {id:101,name:'BURGER',price:499,details:'Grilled patty'},
    {id:102,name:'PIZZZA',price:999},
    {id:103,name:'SHAWARMA',price:299,details:'Loaded zinger'},
    {id:104,name:'MOMOS',price:549,details:'Spicy'},
    {id:105,name:'PARATHA ROLL',price:599},
  ];
  function handleSelectItem(price){
    setCount((x)=>x+1);
    setTotal((y)=>y+price);
  }
  function handleClear(){
    setCount(0);
    setTotal(0);
  }
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>MY CAFE</Text>
        <Text style={styles.subtitle}>
          {menu.length===0?'No items found':`${menu.length}items on the menu`}
        </Text>
      </View>
      <FlatList
        data={menu}
        keyExtractor={(item)=>item.id.toString()}
        renderItem={({item})=>(
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={()=>handleSelectItem(item.price)}
          />
        )}
        contentContainerStyle={styles.listContent}
      />
      <View style={styles.footer}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Items:{count}</Text>
          <Text style={styles.summaryTotal}>Total:Rs:{total}</Text>
        </View>
        <Button title="Clear Order" onPress={handleClear} color="#7c3f1d"/>
      </View>
    </View>
  );
}
const styles=StyleSheet.create({
  container:{
    flex:1,
    padding:16,
    backgroundColor:'#f7efe4',
  },
  header:{
    alignItems:'center',
    paddingVertical:12,
    paddingHorizontal:16,
    marginBottom:14,
    backgroundColor:'#fffdf9',
    borderRadius:12,
    borderWidth:1,
    borderColor:'#e2d4c3',
  },
  title:{
    fontSize:26,
    fontWeight:'800',
    letterSpacing:1.5,
    color:'#3b2314',
  },
  subtitle:{
    fontSize:14,
    marginTop:4,
    color:'#7a6252',
  },
  listContent:{
    paddingBottom:6,
  },
  footer:{
    borderWidth:1,
    borderColor:'#e2d4c3',
    borderRadius:12,
    padding:14,
    marginTop:8,
    backgroundColor:'#fffdf9',
  },
  summaryRow:{
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
    marginBottom:10,
  },
  summaryLabel:{
    fontSize:16,
    fontWeight:'600',
    color:'#3b2314',
  },
  summaryTotal:{
    fontSize:17,
    fontWeight:'800',
    color:'#9c4a1a',
  },
});