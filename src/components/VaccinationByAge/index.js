// Write your code here
import {PieChart, Pie, Cell, Legend} from 'recharts'

import './index.css'

const VaccinationByAge = ({data}) => (
  <div>
    <h1 className="heading">Vaccination by age</h1>
    <PieChart width={1000} height={300}>
      <Pie
        data={data}
        cx="50%"
        cy="50%"
        nameKey="age"
        outerRadius="70%"
        innerRadius="30%"
        dataKey="count"
        label
      >
        <Cell name="18-44" fill="#2d87bb" />
        <Cell name="44-60" fill="#a3df9f" />
        <Cell name="Above 60" fill="#64c2a6" />
      </Pie>
      <Legend
        iconType="circle"
        layout="vertical"
        verticalAlign="middle"
        align="right"
      />
    </PieChart>
  </div>
)

export default VaccinationByAge
