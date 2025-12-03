import Card from "./Card"

function CardList() {
    return (
      <section className="grid grid-cols-4 gap-2.5 mb-6">
        <Card label="Total User" stats="12,458" info="+3 this month"/>
        <Card label="Active Host" stats="2.5M" info="+125k today"/>
        <Card label="Normal User" stats="8.4M" info=""/>
        <Card label="Premium User" stats="12.8M" info=""/>
      </section>
  )
}

export default CardList;