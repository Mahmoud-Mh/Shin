import { MapPin, Star, Ear, Wand2, Shield } from "lucide-react";

export default function Index() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="font-kalam text-4xl md:text-5xl text-teal-500 mb-4">
            Voyage de noces, quelle destination choisir ?
          </h1>
          <p className="font-poppins text-sm text-gray-text max-w-3xl mx-auto">
            Découvrez notre sélection de voyage de noces à la hauteur de vos envies !
          </p>
        </div>

        {/* Destination Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {/* Australia */}
          <div className="relative group">
            <div className="relative h-96 rounded-lg overflow-hidden">
              <img 
                src="https://api.builder.io/api/v1/image/assets/TEMP/f2698ff6db952d8a9d642db0aff683b436837cee?width=608"
                alt="Australia landscape"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-900/80 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin size={16} />
                  <span className="font-poppins text-sm font-medium">Australie</span>
                </div>
                <p className="font-poppins text-xs mb-3 pr-4">
                  L'Australie, la plus grande île du monde. Entre désert, forêt et barrière de corail.
                </p>
                <div className="flex gap-1">
                  <Star size={14} fill="white" />
                  <Star size={14} fill="white" />
                  <Star size={14} fill="white" />
                  <Star size={14} fill="white" />
                  <Star size={14} fill="white" className="opacity-30" />
                </div>
              </div>
            </div>
          </div>

          {/* Maldives */}
          <div className="relative group">
            <div className="relative h-96 rounded-lg overflow-hidden">
              <img 
                src="https://api.builder.io/api/v1/image/assets/TEMP/d23eee6910bb68cea399c8573905a19e48df7016?width=1486"
                alt="Maldives beach"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-red-900/80 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin size={16} />
                  <span className="font-poppins text-sm font-medium">Maldives</span>
                </div>
                <p className="font-poppins text-xs mb-3 pr-4">
                  Les Maldives et leurs trésors sous-marins.
                </p>
                <div className="flex gap-1">
                  <Star size={14} fill="white" />
                  <Star size={14} fill="white" />
                  <Star size={14} fill="white" />
                  <Star size={14} fill="white" />
                  <Star size={14} fill="white" />
                </div>
              </div>
            </div>
          </div>

          {/* Tanzania */}
          <div className="relative group">
            <div className="relative h-96 rounded-lg overflow-hidden">
              <img 
                src="https://api.builder.io/api/v1/image/assets/TEMP/d9fd8fb941f0c40ee93f0137e58dfa280f49da11?width=1280"
                alt="Tanzania sunset"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-yellow-900/80 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin size={16} />
                  <span className="font-poppins text-sm font-medium">Tanzanie</span>
                </div>
                <p className="font-poppins text-xs mb-3 pr-4">
                  La Tanzanie, un safari exceptionnel au cœur de la vie sauvage et authentique.
                </p>
                <div className="flex gap-1">
                  <Star size={14} fill="white" />
                  <Star size={14} fill="white" />
                  <Star size={14} fill="white" />
                  <Star size={14} fill="white" />
                  <Star size={14} fill="white" />
                </div>
              </div>
            </div>
          </div>

          {/* Thailand */}
          <div className="relative group">
            <div className="relative h-96 rounded-lg overflow-hidden">
              <img 
                src="https://api.builder.io/api/v1/image/assets/TEMP/65d51ca67ced305d65748262c40f5aa1786624a1?width=1320"
                alt="Thailand beach"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-teal-800/80 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin size={16} />
                  <span className="font-poppins text-sm font-medium">Thaïlande</span>
                </div>
                <p className="font-poppins text-xs mb-3 pr-4">
                  La Thaïlande, entre Soleil, eau chaude et vue imprenable.
                </p>
                <div className="flex gap-1">
                  <Star size={14} fill="white" />
                  <Star size={14} fill="white" />
                  <Star size={14} fill="white" />
                  <Star size={14} fill="white" />
                  <Star size={14} fill="white" className="opacity-30" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* What Makes Us Unique Section */}
        <div className="text-center mb-16">
          <h2 className="font-kalam text-4xl md:text-5xl text-teal-500 mb-8">
            Ce qui nous rend unique
          </h2>
          <p className="font-poppins text-sm text-gray-text mb-12 max-w-4xl mx-auto">
            Votre expert voyage prend le temps de comprendre vos envies et vous aidera dans l'organisation de votre voyage de noces.
          </p>

          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Large Image */}
            <div className="flex-1 max-w-2xl">
              <img 
                src="https://api.builder.io/api/v1/image/assets/TEMP/57425424f45d558394c6d34004a3b4d9f113c609?width=1152"
                alt="Couple on beach"
                className="w-full h-auto rounded-lg"
              />
              <div className="mt-8 text-left">
                <h3 className="font-poppins text-sm font-bold text-teal-500 mb-2 underline">
                  Organiser votre lune de miel n'aura jamais été aussi simple !
                </h3>
                <p className="font-poppins text-sm text-gray-text leading-relaxed">
                  Vous recherchez un voyage de noces pas cher, un voyage de noces luxe,
                  une destination farniente ou encore à partir avec vos enfants, nous vous 
                  accompagnons à chaque étape de votre voyage pour répondre à vos besoins.
                </p>
                <a href="#" className="font-poppins text-xs text-teal-500 underline">
                  En savoir plus
                </a>
              </div>
            </div>

            {/* Features */}
            <div className="flex-1 space-y-12">
              <div className="flex items-start gap-6">
                <div className="bg-teal-50 p-4 rounded-full">
                  <Ear className="w-12 h-12 text-teal-500" />
                </div>
                <div className="text-left">
                  <h3 className="font-poppins text-sm font-bold text-teal-500 mb-2">
                    À votre écoute
                  </h3>
                  <p className="font-poppins text-sm text-gray-text leading-relaxed">
                    Votre expert voyage prend le temps de comprendre vos envies et vous aidera dans l'organisation de votre voyage de noces.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-teal-50 p-4 rounded-full">
                  <Wand2 className="w-12 h-12 text-teal-500" />
                </div>
                <div className="text-left">
                  <h3 className="font-poppins text-sm font-bold text-teal-500 mb-2">
                    Création sur-mesure
                  </h3>
                  <p className="font-poppins text-sm text-gray-text leading-relaxed">
                    Votre expert voyage crée un voyage de noces sur-mesure entièrement personnalisé pour vous.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-teal-50 p-4 rounded-full">
                  <Shield className="w-12 h-12 text-teal-500" />
                </div>
                <div className="text-left">
                  <h3 className="font-poppins text-sm font-bold text-teal-500 mb-2">
                    Nos prestations exclusives
                  </h3>
                  <p className="font-poppins text-sm text-gray-text leading-relaxed">
                    Nous vous proposons des services qui vous faciliteront et vous accompagneront tout au long de votre séjour.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="relative h-96 bg-white">
          {/* Teal content section - 45% width */}
          <div className="absolute left-0 top-0 bg-teal-500 px-12 py-16 z-10" style={{width: '45%', height: '100%', borderRadius: '20px 0 0 20px'}}>
            <h2 className="font-kalam text-4xl text-white mb-6 leading-tight">
              Demandez votre devis
              <br />
              en ligne gratuitement !
            </h2>
            <p className="font-poppins text-sm text-white mb-8">
              My Honeymoon, confectionne avec vous des devis sur-mesures pour votre voyage de noce.
            </p>
            <button className="border-2 border-white rounded-full px-6 py-3 font-poppins text-sm font-bold text-white hover:bg-white hover:text-teal-500 transition-colors">
              Demander un devis
            </button>
          </div>

          {/* Photo invading the teal section with white border */}
          <div className="absolute top-16 z-20" style={{ left: '35%', width: '55%', height: '90%', top: '-20%', bottom: '10%', borderRadius: '10%'}}>
            {/* White border frame */}
            <div className="w-full h-full bg-white p-2" style={{borderRadius: '0 20px 0 0'}}>
              {/* Photo */}
              <div className="w-full h-full overflow-hidden" style={{borderRadius: '0 18px 0 0'}}>
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/2fb3749858be9a45f775cca8c001f288588f955d?width=1604"
                  alt="Temple landscape"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Two white circular outlines at bottom-right intersection */}
          <div className="absolute bottom-4 z-30" style={{left: '43%'}}>
            <div className="relative">
              {/* Large outer circle */}
              <div className="w-20 h-20 rounded-full border-3 border-white bg-transparent"></div>
              {/* Smaller overlapping circle */}
              <div className="w-24 h-14 rounded-full border-3 border-white bg-transparent absolute top-3 left-6"></div>
            </div>
          </div>
        </div>
      </div>

      {/* My Liste Section */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <div className="mb-8">
            <img 
              src="https://api.builder.io/api/v1/image/assets/TEMP/71bf257fb81837c182e994a618b8b6cbdf140f60?width=326"
              alt="My Liste Logo"
              className="h-24 mx-auto"
            />
          </div>
          <p className="font-poppins text-sm text-gray-text max-w-4xl mx-auto mb-12">
            Avec My Liste, votre famille et vos amis participent à votre voyage de noces …
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div className="text-center">
            <div className="bg-teal-50 w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center">
              <span className="font-poppins text-2xl font-bold text-teal-500">1.</span>
            </div>
            <p className="font-poppins text-sm text-gray-text">
              Remplissez le formulaire
              <br />
              pour créer votre liste.
            </p>
          </div>

          <div className="text-center">
            <div className="bg-teal-50 w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center">
              <span className="font-montserrat text-2xl font-bold text-teal-500">2.</span>
            </div>
            <p className="font-poppins text-sm text-gray-text">
              Personnalisez et remplissez votre espace.
            </p>
          </div>

          <div className="text-center">
            <div className="bg-teal-50 w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center">
              <span className="font-montserrat text-2xl font-bold text-teal-500">3.</span>
            </div>
            <p className="font-poppins text-sm text-gray-text">
              Informez vos proches grâce à l'invitation électronique que nous mettons à votre disposition.
            </p>
          </div>
        </div>

        <div className="text-center">
          <button className="border-2 border-teal-500 text-teal-500 rounded-full px-8 py-3 font-poppins text-sm font-bold hover:bg-teal-500 hover:text-white transition-colors">
            Découvrir my liste
          </button>
        </div>
      </div>
    </div>
  );
}
