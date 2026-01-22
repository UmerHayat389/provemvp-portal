import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
// import { RechartsDevtools } from '@recharts/devtools';



// const data = [
//   {name: "Monday" , Time: '4 Hours'},
//   {name: "Tuesday" , Time: '4 Hours'},
//   {name: "Wednesday" , Time: '4 Hours'},
//   {name: "Thursday" , Time: '4 Hours'},
//   {name: "Friday" , Time: '4 Hours'},
// ]

const Chart = () => {
  return (
     <BarChart
      style={{ width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618 }}
      responsive
      data={data}
      margin={{
        top: 20,
        right: 0,
        left: 0,
        bottom: 5,
      }}
    >
      <CartesianGrid strokeDasharray="3 3" stroke='#ccc' />
      <XAxis dataKey="name" />
      <YAxis width="auto" />
      <Tooltip />
      <Legend />
      <Bar dataKey="pv" stackId="a" fill="#8884d8" background />
      <Bar dataKey="uv" stackId="a" fill="#82ca9d" background />
      <RechartsDevtools />
    </BarChart>
  );
};
  
export default Chart