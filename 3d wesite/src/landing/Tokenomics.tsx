import React from 'react';
import ReactApexChart from 'react-apexcharts';
import GlowingCard from '../components/GlowingCard';

export const Tokenomics: React.FC = () => {
  const chartOptions: any = {
    chart: {
      type: 'donut',
      background: 'transparent',
    },
    labels: ['Liquidity Pool', 'Staking Rewards', 'Marketing', 'Treasury Reserves', 'Founding Team'],
    colors: ['#ff6a00', '#ff9500', '#ffa726', '#b54b00', '#222222'],
    stroke: {
      show: true,
      colors: ['#050505'],
      width: 4,
    },
    plotOptions: {
      pie: {
        donut: {
          size: '75%',
          labels: {
            show: true,
            name: {
              show: true,
              fontSize: '14px',
              fontFamily: 'Space Grotesk, sans-serif',
              color: '#a0a0a0',
              offsetY: -5,
            },
            value: {
              show: true,
              fontSize: '22px',
              fontFamily: 'Space Grotesk, sans-serif',
              fontWeight: 'bold',
              color: '#ffffff',
              offsetY: 5,
              formatter: function (val: string) {
                return val + '%';
              },
            },
            total: {
              show: true,
              label: 'Total supply',
              color: '#a0a0a0',
              formatter: function () {
                return '100M QNX';
              },
            },
          },
        },
      },
    },
    legend: {
      show: false,
    },
    dataLabels: {
      enabled: false,
    },
    tooltip: {
      enabled: true,
      theme: 'dark',
      y: {
        formatter: function (val: number) {
          return val + '% of supply';
        },
      },
    },
  };

  const chartSeries = [40, 25, 20, 10, 5];

  const distribution = [
    { label: 'Liquidity Pool (Locked)', value: '40%', amount: '40,000,000 QNX', color: 'bg-[#ff6a00]' },
    { label: 'Staking Rewards Vault', value: '25%', amount: '25,000,000 QNX', color: 'bg-[#ff9500]' },
    { label: 'Marketing & Ecosystem', value: '20%', amount: '20,000,000 QNX', color: 'bg-[#ffa726]' },
    { label: 'Treasury Reserves', value: '10%', amount: '10,000,000 QNX', color: 'bg-[#b54b00]' },
    { label: 'Founding Team (Vested)', value: '5%', amount: '5,000,000 QNX', color: 'bg-[#222222]' },
  ];

  return (
    <section id="tokenomics" className="py-24 relative bg-darkbg">
      {/* Background neon glow */}
      <div className="absolute bottom-1/4 left-1/4 w-[350px] h-[350px] bg-primaryorange/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-primaryorange uppercase bg-primaryorange/10 px-3.5 py-1.5 rounded-full">
            TOKENOMICS INDEX
          </span>
          <h2 className="font-space text-4xl md:text-5xl font-extrabold text-white mt-4">
            Token Distribution Model
          </h2>
          <p className="text-textmuted text-sm md:text-base mt-4">
            The native utility coin (QNX) drives staking bonuses, direct level overrides, and operates gas limits on the network.
          </p>
        </div>

        {/* Chart + Legend Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Legend Details */}
          <div className="lg:col-span-6 flex flex-col space-y-4 order-2 lg:order-1 text-left">
            {distribution.map((item, idx) => (
              <GlowingCard key={idx} className="p-5 flex items-center justify-between border border-white/5 bg-darkcard/30">
                <div className="flex items-center space-x-4">
                  <div className={`w-3.5 h-3.5 rounded-full ${item.color} shadow-lg`} />
                  <div className="flex flex-col">
                    <span className="text-white font-medium text-sm sm:text-base">{item.label}</span>
                    <span className="text-xs text-textmuted font-mono">{item.amount}</span>
                  </div>
                </div>
                <div className="font-space text-xl font-extrabold text-white">{item.value}</div>
              </GlowingCard>
            ))}
          </div>

          {/* Donut Chart visual */}
          <div className="lg:col-span-6 flex justify-center items-center order-1 lg:order-2">
            <div className="relative w-full max-w-[420px] aspect-square flex items-center justify-center p-8 bg-neutral-900/40 rounded-full border border-white/5 backdrop-blur-md">
              <div className="w-full">
                <ReactApexChart options={chartOptions} series={chartSeries} type="donut" height="380" />
              </div>
              {/* Inner ring overlay */}
              <div className="absolute inset-[30%] bg-black/60 rounded-full border border-white/5 -z-10 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tokenomics;
