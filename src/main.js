import './style.css';
import { initCanvas } from './canvas.js';

document.querySelector('#app').innerHTML = `
  <!-- Header -->
  <header class="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
    <div class="max-w-7xl mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
      <div class="text-2xl font-serif font-bold tracking-widest text-brand-silver">SWORDS</div>
      <nav class="hidden md:flex gap-8 text-sm font-bold tracking-wider uppercase text-brand-silver-light">
        <a href="#home" class="hover:text-white transition-colors">Home</a>
        <a href="#product" class="hover:text-white transition-colors">Shilajit</a>
        <a href="#about" class="hover:text-white transition-colors">About Us</a>
        <a href="#contact" class="hover:text-white transition-colors">Contact Us</a>
      </nav>
      <button class="text-brand-silver hover:text-white relative">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
        <span class="absolute -top-2 -right-2 bg-brand-silver text-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">0</span>
      </button>
    </div>
  </header>

  <!-- Marquee -->
  <div class="w-full bg-brand-silver text-brand-black py-2 overflow-hidden border-b border-brand-silver-dark relative z-40 mt-[72px]">
    <div class="whitespace-nowrap animate-marquee flex space-x-8 font-bold text-sm tracking-widest uppercase">
      <span>SHILAJIT DONE BETTER</span>
      <span>•</span>
      <span>DOUBLE PURIFIED</span>
      <span>•</span>
      <span>THE SWORD OF MOUNTAINS</span>
      <span>•</span>
      <span>SHILAJIT DONE BETTER</span>
      <span>•</span>
      <span>DOUBLE PURIFIED</span>
      <span>•</span>
      <span>THE SWORD OF MOUNTAINS</span>
      <span>•</span>
      <span>SHILAJIT DONE BETTER</span>
      <span>•</span>
      <span>DOUBLE PURIFIED</span>
      <span>•</span>
      <span>THE SWORD OF MOUNTAINS</span>
    </div>
  </div>

  <!-- Anti-Gravity Canvas Background -->
  <canvas id="bg-canvas" class="fixed top-0 left-0 w-full h-full z-0 pointer-events-none"></canvas>

  <main class="relative z-10">
    <!-- Hero Section -->
    <section id="home" class="pt-16 pb-16 px-4 md:px-8 max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[80vh] text-center">
      <h1 class="text-6xl md:text-8xl font-bold mb-6 tracking-tight text-glow">The Edge of <span class="text-brand-silver">Purity</span></h1>
      <p class="text-xl md:text-2xl text-brand-silver-light max-w-2xl mb-10 font-light">Double-purified Shilajit sourced directly from the high-altitude peaks of Pakistan. Experience raw, unyielding power.</p>
      <button class="bg-brand-silver text-brand-black px-10 py-4 rounded-full font-bold text-lg hover:bg-white transition-all transform hover:scale-105 shadow-[0_0_15px_rgba(192,192,192,0.4)]" onclick="document.getElementById('product').scrollIntoView({behavior: 'smooth'})">
        Forge Your Path
      </button>
    </section>

    <!-- Trust Bar -->
    <section class="border-y border-white/10 bg-black/50 backdrop-blur-sm py-8">
      <div class="max-w-6xl mx-auto px-4 flex flex-wrap justify-center gap-8 md:gap-16 text-brand-silver text-sm md:text-base font-bold uppercase tracking-wider">
        <div class="flex items-center gap-2">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          100% Potency
        </div>
        <div class="flex items-center gap-2">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
          Lab Tested
        </div>
        <div class="flex items-center gap-2">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path></svg>
          Premium Quality
        </div>
      </div>
    </section>

    <!-- Why Shilajit Stats -->
    <section id="stats" class="py-24 px-4 max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-4xl md:text-5xl font-bold font-serif mb-4">Why Swords Shilajit?</h2>
        <p class="text-brand-silver-light text-lg">The apex of natural supplementation, forged in the mountains.</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="glass-panel p-8 text-center hover:border-brand-silver transition-colors">
          <div class="text-4xl font-bold text-brand-silver mb-4">85+</div>
          <h3 class="text-xl font-bold mb-2">Trace Minerals</h3>
          <p class="text-brand-silver-light text-sm">Packed with fulvic acid and essential minerals required for peak cellular function.</p>
        </div>
        <div class="glass-panel p-8 text-center hover:border-brand-silver transition-colors">
          <div class="text-4xl font-bold text-brand-silver mb-4">100%</div>
          <h3 class="text-xl font-bold mb-2">Double Purified</h3>
          <p class="text-brand-silver-light text-sm">Filtered multiple times using traditional methods to ensure absolutely zero heavy metals.</p>
        </div>
        <div class="glass-panel p-8 text-center hover:border-brand-silver transition-colors">
          <div class="text-4xl font-bold text-brand-silver mb-4">ATP</div>
          <h3 class="text-xl font-bold mb-2">Energy Production</h3>
          <p class="text-brand-silver-light text-sm">Clinically shown to support mitochondrial function for clean, sustained natural energy.</p>
        </div>
      </div>
    </section>

    <!-- Product E-commerce Layout -->
    <section id="product" class="py-24 bg-white/5 border-y border-white/10">
      <div class="max-w-7xl mx-auto px-4 md:px-8">
        <div class="grid md:grid-cols-2 gap-16">
          <!-- Left: Image Gallery -->
          <div class="space-y-4">
            <div class="aspect-square rounded-2xl overflow-hidden border border-white/10 bg-black/50 relative">
              <img src="/jar.png" alt="Swords Shilajit Jar" class="w-full h-full object-cover">
              <div class="absolute bottom-4 left-4 bg-brand-silver text-black px-3 py-1 font-bold text-xs rounded uppercase">Double Purified</div>
            </div>
            <div class="grid grid-cols-4 gap-4">
              <div class="aspect-square rounded-lg overflow-hidden border-2 border-brand-silver cursor-pointer"><img src="/jar.png" class="w-full h-full object-cover"></div>
              <div class="aspect-square rounded-lg overflow-hidden border border-white/10 opacity-70 hover:opacity-100 cursor-pointer"><img src="/texture.png" class="w-full h-full object-cover"></div>
              <div class="aspect-square rounded-lg overflow-hidden border border-white/10 opacity-70 hover:opacity-100 cursor-pointer bg-black/50 flex items-center justify-center">Video</div>
              <div class="aspect-square rounded-lg overflow-hidden border border-white/10 opacity-70 hover:opacity-100 cursor-pointer bg-black/50 flex items-center justify-center">Label</div>
            </div>
          </div>
          
          <!-- Right: Details & Pricing -->
          <div>
            <h2 class="text-4xl md:text-5xl font-bold font-serif mb-2">Swords Shilajit Resin</h2>
            <div class="flex items-center gap-2 text-brand-silver mb-6">
              <div class="flex text-yellow-500">★★★★★</div>
              <span class="text-sm underline cursor-pointer">1,402 reviews</span>
            </div>
            <div class="text-3xl font-bold mb-8">£50.00</div>
            
            <p class="text-brand-silver-light mb-8 leading-relaxed">Experience the highest grade Himalayan Shilajit. Double-purified for maximum potency. Enhances stamina, sharpens cognition, and restores natural vitality.</p>
            
            <h3 class="font-bold text-sm tracking-widest uppercase mb-4 text-brand-silver">Bundle Up & Save</h3>
            <div class="space-y-4 mb-8">
              <!-- Option 1 -->
              <label class="flex items-center justify-between p-4 border border-brand-silver-dark rounded-xl cursor-pointer hover:border-brand-silver transition-colors bg-black/40">
                <div class="flex items-center gap-4">
                  <input type="radio" name="bundle" value="1" class="w-5 h-5 accent-brand-silver" checked>
                  <div>
                    <h4 class="font-bold text-lg">Buy 1 <span class="ml-2 text-xs bg-brand-silver text-black px-2 py-1 rounded">1 Month Supply</span></h4>
                  </div>
                </div>
                <div class="font-bold text-xl">£50.00</div>
              </label>

              <!-- Option 2 -->
              <label class="flex items-center justify-between p-4 border border-brand-silver rounded-xl cursor-pointer bg-brand-silver/10 relative overflow-hidden">
                <div class="absolute top-0 right-0 bg-brand-silver text-black text-xs font-bold px-3 py-1 rounded-bl-lg">MOST POPULAR</div>
                <div class="flex items-center gap-4">
                  <input type="radio" name="bundle" value="2" class="w-5 h-5 accent-brand-silver">
                  <div>
                    <h4 class="font-bold text-lg">Buy 2 Get 1 Free <span class="ml-2 text-xs bg-brand-silver text-black px-2 py-1 rounded">3 Month Supply</span></h4>
                    <div class="text-sm text-brand-silver-dark line-through">£150.00</div>
                  </div>
                </div>
                <div class="font-bold text-xl">£100.00</div>
              </label>

              <!-- Option 3 -->
              <label class="flex items-center justify-between p-4 border border-brand-silver-dark rounded-xl cursor-pointer hover:border-brand-silver transition-colors bg-black/40">
                <div class="flex items-center gap-4">
                  <input type="radio" name="bundle" value="3" class="w-5 h-5 accent-brand-silver">
                  <div>
                    <h4 class="font-bold text-lg">Buy 3 Get 2 Free <span class="ml-2 text-xs bg-brand-silver text-black px-2 py-1 rounded">5 Month Supply</span></h4>
                    <div class="text-sm text-brand-silver-dark line-through">£250.00</div>
                  </div>
                </div>
                <div class="font-bold text-xl">£150.00</div>
              </label>
            </div>

            <div class="border-t border-white/10 pt-6 mb-8">
              <h4 class="font-bold text-sm tracking-widest uppercase mb-4 text-brand-silver">Purchase Options</h4>
              <div class="space-y-3">
                 <label class="flex items-center gap-3 cursor-pointer">
                  <input type="radio" name="purchase_type" value="onetime" class="w-4 h-4 accent-brand-silver">
                  <span>One-time purchase</span>
                 </label>
                 <label class="flex items-center gap-3 cursor-pointer p-3 border border-dashed border-brand-silver/50 rounded-lg bg-brand-silver/5">
                  <input type="radio" name="purchase_type" value="subscribe" class="w-4 h-4 accent-brand-silver" checked>
                  <div class="flex-1">
                    <span class="font-bold">Save 20% with Automatic Refills</span>
                    <p class="text-xs text-brand-silver-light">Delivered every month | Cancel anytime</p>
                  </div>
                 </label>
              </div>
            </div>

            <button id="checkout-btn" class="w-full bg-brand-silver text-black py-4 rounded-xl font-bold text-xl hover:bg-white transition-colors flex justify-center items-center gap-2 shadow-[0_0_20px_rgba(192,192,192,0.3)]">
              Add to Cart <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </button>
            <p class="text-center text-brand-silver-dark text-xs mt-4">Free global shipping on orders over £100.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section id="testimonials" class="py-24 px-4 max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-4xl font-bold font-serif mb-4">Forged in Excellence</h2>
        <p class="text-brand-silver-light">See what our community has to say.</p>
      </div>
      <div class="grid md:grid-cols-3 gap-8">
        <div class="glass-panel p-8 relative">
          <div class="text-brand-silver text-4xl absolute top-4 right-4 opacity-20">"</div>
          <div class="flex text-yellow-500 mb-4">★★★★★</div>
          <h4 class="font-bold mb-2">Unreal Energy</h4>
          <p class="text-brand-silver-light text-sm mb-6">"I've tried a lot of supplements, but Swords Shilajit is different. The clarity and sustained energy throughout the day is unmatched. Highly recommend."</p>
          <div class="font-bold text-sm">— James H. <span class="text-brand-silver font-normal ml-2">Verified Buyer</span></div>
        </div>
        <div class="glass-panel p-8 relative border-brand-silver/50">
          <div class="text-brand-silver text-4xl absolute top-4 right-4 opacity-20">"</div>
          <div class="flex text-yellow-500 mb-4">★★★★★</div>
          <h4 class="font-bold mb-2">The Real Deal</h4>
          <p class="text-brand-silver-light text-sm mb-6">"You can taste the purity. It dissolves perfectly and gives me that immediate grounded focus before the gym. Worth every penny."</p>
          <div class="font-bold text-sm">— David M. <span class="text-brand-silver font-normal ml-2">Verified Buyer</span></div>
        </div>
        <div class="glass-panel p-8 relative">
          <div class="text-brand-silver text-4xl absolute top-4 right-4 opacity-20">"</div>
          <div class="flex text-yellow-500 mb-4">★★★★★</div>
          <h4 class="font-bold mb-2">Life Changing</h4>
          <p class="text-brand-silver-light text-sm mb-6">"My brain fog is gone. It took a few days to really feel the effects, but now I can't start my morning without it. Phenomenal quality."</p>
          <div class="font-bold text-sm">— Sarah T. <span class="text-brand-silver font-normal ml-2">Verified Buyer</span></div>
        </div>
      </div>
    </section>

    <!-- About Us Placeholder -->
    <section id="about" class="py-24 border-y border-white/10 bg-black/40">
      <div class="max-w-3xl mx-auto px-4 text-center">
        <h2 class="text-4xl font-bold font-serif mb-6">Our Story</h2>
        <p class="text-brand-silver-light leading-relaxed mb-6">Swords was born out of a desire for uncompromising quality. The market is flooded with impure, low-grade resin. We traveled to the high altitudes of Pakistan to source the rarest, most potent Shilajit on earth. We believe in the power of the Saif—cutting away the unnecessary, leaving only the pure.</p>
        <p class="text-brand-silver-light leading-relaxed">This section will be expanded as we build out the full brand narrative and team profiles.</p>
      </div>
    </section>

    <!-- Contact Us Placeholder -->
    <section id="contact" class="py-24 px-4 max-w-xl mx-auto text-center">
      <h2 class="text-4xl font-bold font-serif mb-6">Contact Us</h2>
      <p class="text-brand-silver-light mb-8">Have questions? We're here to help.</p>
      <form class="space-y-4 text-left" onsubmit="event.preventDefault(); alert('Message sent! (Demo)');">
        <input type="text" placeholder="Name" class="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-brand-silver">
        <input type="email" placeholder="Email" class="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-brand-silver">
        <textarea placeholder="Message" rows="4" class="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-brand-silver"></textarea>
        <button type="submit" class="w-full bg-brand-silver text-black py-4 rounded-xl font-bold hover:bg-white transition-colors">Send Message</button>
      </form>
    </section>
  </main>

  <!-- Footer -->
  <footer class="bg-[#050505] border-t border-white/10 pt-16 pb-8 relative z-10">
    <div class="max-w-7xl mx-auto px-4 md:px-8">
      <!-- Newsletter Top -->
      <div class="bg-brand-silver text-black rounded-2xl p-8 md:p-12 mb-16 flex flex-col md:flex-row items-center justify-between gap-8">
        <div class="md:w-1/2">
          <h3 class="text-3xl font-bold font-serif mb-2">Subscribe to our Emails</h3>
          <p class="text-sm">Be a part of our wellness journey. Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
        </div>
        <div class="md:w-1/2 w-full flex flex-col sm:flex-row gap-2">
          <input type="email" placeholder="Enter your email..." class="flex-1 bg-white border border-gray-300 text-black px-4 py-3 rounded-lg focus:outline-none">
          <button class="bg-black text-brand-silver font-bold px-8 py-3 rounded-lg hover:bg-gray-900 transition-colors">SUBSCRIBE</button>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <!-- Brand -->
        <div class="col-span-1 md:col-span-1">
          <div class="text-3xl font-serif font-bold tracking-widest text-brand-silver mb-4">SWORDS</div>
          <p class="text-brand-silver-light text-sm mb-4">Nature's potent elixir. Explore the benefits of double-purified Shilajit.</p>
          <a href="mailto:info@swordsshilajit.com" class="text-brand-silver hover:text-white flex items-center gap-2 text-sm">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
            info@swordsshilajit.com
          </a>
        </div>
        <!-- Menu -->
        <div>
          <h4 class="font-bold mb-6 tracking-widest uppercase text-sm">Menu</h4>
          <ul class="space-y-3 text-brand-silver-light text-sm">
            <li><a href="#product" class="hover:text-brand-silver transition-colors">Shop Shilajit</a></li>
            <li><a href="#stats" class="hover:text-brand-silver transition-colors">Benefits</a></li>
            <li><a href="#about" class="hover:text-brand-silver transition-colors">About Us</a></li>
            <li><a href="#contact" class="hover:text-brand-silver transition-colors">Contact</a></li>
          </ul>
        </div>
        <!-- Information -->
        <div>
          <h4 class="font-bold mb-6 tracking-widest uppercase text-sm">Information</h4>
          <ul class="space-y-3 text-brand-silver-light text-sm">
            <li><a href="#" class="hover:text-brand-silver transition-colors">FAQs</a></li>
            <li><a href="#" class="hover:text-brand-silver transition-colors">Privacy Policy</a></li>
            <li><a href="#" class="hover:text-brand-silver transition-colors">Refund Policy</a></li>
            <li><a href="#" class="hover:text-brand-silver transition-colors">Shipping Policy</a></li>
            <li><a href="#" class="hover:text-brand-silver transition-colors">Terms of Service</a></li>
          </ul>
        </div>
        <!-- Socials -->
        <div>
          <h4 class="font-bold mb-6 tracking-widest uppercase text-sm">Let's Connect</h4>
          <div class="flex gap-4 text-brand-silver">
            <a href="#" class="hover:text-white transition-colors"><svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg></a>
            <a href="#" class="hover:text-white transition-colors"><svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg></a>
            <a href="#" class="hover:text-white transition-colors"><svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg></a>
          </div>
        </div>
      </div>

      <div class="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-brand-silver-dark">
        <div class="mb-4 md:mb-0">© 2026 Swords Shilajit. All rights reserved.</div>
        <div class="flex gap-2 opacity-50">
          <div class="w-10 h-6 bg-white rounded flex items-center justify-center text-black font-bold">VISA</div>
          <div class="w-10 h-6 bg-white rounded flex items-center justify-center text-black font-bold">MC</div>
          <div class="w-10 h-6 bg-white rounded flex items-center justify-center text-black font-bold">AMEX</div>
          <div class="w-10 h-6 bg-white rounded flex items-center justify-center text-black font-bold">PAY</div>
        </div>
      </div>
    </div>
  </footer>

  <!-- Sticky Mobile Add to Cart (Only visible on small screens) -->
  <div class="fixed bottom-0 left-0 w-full bg-black border-t border-white/10 p-4 z-40 md:hidden flex justify-between items-center backdrop-blur-md bg-opacity-90">
    <div>
      <div class="font-bold">Swords Shilajit</div>
      <div class="text-brand-silver text-sm">From £50.00</div>
    </div>
    <button onclick="document.getElementById('product').scrollIntoView({behavior: 'smooth'})" class="bg-brand-silver text-black px-6 py-2 rounded-lg font-bold shadow-[0_0_10px_rgba(192,192,192,0.3)]">
      Buy Now
    </button>
  </div>

  <!-- Floating Chat Support Button -->
  <button class="fixed bottom-6 right-6 z-50 bg-brand-silver text-black w-14 h-14 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(192,192,192,0.4)] hover:scale-110 transition-transform" onclick="alert('Support Chat (Demo)')">
    <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>
  </button>

  <!-- Welcome Popup Modal (Hidden by default) -->
  <div id="welcome-modal" class="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm opacity-0 pointer-events-none transition-opacity duration-500">
    <div class="bg-brand-black border border-brand-silver/30 p-8 rounded-2xl max-w-md w-full mx-4 text-center relative overflow-hidden shadow-[0_0_30px_rgba(192,192,192,0.1)]">
      <div class="absolute -top-10 -right-10 text-brand-silver/10">
        <svg class="w-32 h-32 transform rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M14.121 14.121L19 19m-7-7l-7-7m7 7l-2.829 2.829M7 7l-2.829 2.829M21 3l-3 3"></path></svg>
      </div>
      <button id="close-modal" class="absolute top-4 right-4 text-brand-silver hover:text-white">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
      </button>
      <h3 class="font-serif text-brand-silver tracking-widest text-sm mb-4">SWORDS SHILAJIT</h3>
      <h2 class="text-4xl font-bold mb-2">10% Off</h2>
      <p class="text-xl mb-6 text-brand-silver-light">Your first forging.</p>
      <p class="text-sm text-brand-silver-dark mb-6">To claim, let us know: Who are you shopping for today?</p>
      <div class="space-y-3 relative z-10">
        <button class="w-full border border-brand-silver text-brand-silver hover:bg-brand-silver hover:text-black py-3 rounded-xl font-bold transition-colors">Myself</button>
        <button class="w-full border border-brand-silver text-brand-silver hover:bg-brand-silver hover:text-black py-3 rounded-xl font-bold transition-colors">Someone Else</button>
      </div>
    </div>
  </div>

  <!-- Fake Checkout Modal -->
  <div id="checkout-modal" class="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 backdrop-blur-md opacity-0 pointer-events-none transition-opacity duration-300">
    <div class="bg-brand-black border border-brand-silver/30 p-8 rounded-2xl max-w-lg w-full mx-4 relative shadow-[0_0_40px_rgba(192,192,192,0.2)]">
      <button id="close-checkout" class="absolute top-4 right-4 text-brand-silver hover:text-white">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
      </button>
      <h2 class="text-3xl font-bold mb-6 font-serif border-b border-white/10 pb-4">Secure Checkout (Demo)</h2>
      <div class="space-y-4 mb-6">
        <div>
          <label class="block text-sm text-brand-silver mb-1">Email Address</label>
          <input type="email" class="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-brand-silver" placeholder="you@example.com">
        </div>
        <div class="grid grid-cols-2 gap-4">
           <div>
            <label class="block text-sm text-brand-silver mb-1">First Name</label>
            <input type="text" class="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-brand-silver">
          </div>
          <div>
            <label class="block text-sm text-brand-silver mb-1">Last Name</label>
            <input type="text" class="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-brand-silver">
          </div>
        </div>
        <div>
          <label class="block text-sm text-brand-silver mb-1">Card Number</label>
          <input type="text" class="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-brand-silver" placeholder="**** **** **** ****">
        </div>
      </div>
      <button class="w-full bg-brand-silver text-black py-4 rounded-xl font-bold text-xl hover:bg-white transition-colors" onclick="alert('Payment Successful! (Demo)')">
        Pay Now
      </button>
      <p class="text-center text-xs text-brand-silver-dark mt-4">This is a simulated checkout. Stripe will be integrated here later.</p>
    </div>
  </div>

  <style>
    @keyframes marquee {
      0% { transform: translateX(0%); }
      100% { transform: translateX(-50%); }
    }
    .animate-marquee {
      animation: marquee 20s linear infinite;
    }
  </style>
`;

// Initialize Canvas
initCanvas();

// Show Welcome popup after 3 seconds
setTimeout(() => {
  const modal = document.getElementById('welcome-modal');
  modal.classList.remove('opacity-0', 'pointer-events-none');
}, 3000);

document.getElementById('close-modal').addEventListener('click', () => {
  const modal = document.getElementById('welcome-modal');
  modal.classList.add('opacity-0', 'pointer-events-none');
});

// Checkout logic
document.getElementById('checkout-btn').addEventListener('click', () => {
  const modal = document.getElementById('checkout-modal');
  modal.classList.remove('opacity-0', 'pointer-events-none');
});

document.getElementById('close-checkout').addEventListener('click', () => {
  const modal = document.getElementById('checkout-modal');
  modal.classList.add('opacity-0', 'pointer-events-none');
});
