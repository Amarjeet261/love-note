import React from 'react';
import { Heart } from 'lucide-react';
import { SVGAssets } from './SVGAssets';

export default function Envelope({ isOpen, onOpen }) {
  return (
    <div className="fade-in flex flex-col items-center w-full">
      <div className="px-4 py-1.5 mb-3 text-xs font-bold uppercase tracking-widest bg-primary-light text-primary-dark rounded-full border border-primary-light/20 shadow-sm flex items-center gap-1.5">
        <Heart size={14} fill="currentColor" /> FOR MY FAVOURITE PERSON
      </div>
      <h1 className="font-serif text-3xl md:text-4xl font-extrabold text-text-title mt-2 mb-1 text-center">
        a little world, made for you
      </h1>
      <div className="font-handwritten text-2xl md:text-3xl text-primary-dark italic -mt-1 mb-5">
        happy girlfriend's day, my love ♡
      </div>
      
      <div className="float-item animate-bounce-slow w-[100px] h-[100px] my-4">
        <SVGAssets.PuppyHiding />
      </div>

      <div 
        className={`envelope-wrapper my-8 ${isOpen ? 'open' : ''}`}
        onClick={onOpen}
      >
        <div className="envelope">
          <div className="envelope-right-wing"></div>
        </div>
        <div className="envelope-flap"></div>
        <div className="envelope-letter">
          <Heart size={20} fill="#FF7597" color="#FF7597" className="float-item" />
          <div className="font-handwritten text-xl text-primary-dark mt-1.5 font-bold">
            Open Me!
          </div>
        </div>
        <div className="wax-seal">L</div>
      </div>
    </div>
  );
}
