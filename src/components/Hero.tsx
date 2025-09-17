import profilePicture from "../assets/pp.JPG";
import Profiles from "./Profiles";

const Hero = () => {
  return (
    <section className="flex flex-col gap-8 ">
      <div className="flex flex-col items-center sm:flex-row gap-24 justify-center">
        <div className="flex-1 order-2">
          <h2 className="text-2xl font-bold mt-4">
            Merhaba, ben Hızır Kocaman
          </h2>
          <div className="flex gap-4 items-center mt-4">
            <h3 className="text-xl text-gray-800 mt-1">Frontend Developer</h3>
            <span className="py-1 px-2 bg-indigo-200 font-light text-xs rounded">
              Kutucukçu
            </span>
          </div>
          <div className="text-gray-600 text-lg font-light flex flex-col gap-2 mt-4">
            <p>
              React ve modern web ekosistemini kullanarak sade, şık ve etkili
              kullanıcı deneyimleri geliştiriyorum.
            </p>
            <p>
              Kendimi sürekli geliştirmeyi, öğrendiklerimi projelerime aktarmayı
              ve ekip çalışmalarıyla değer katmayı önemsiyorum.
            </p>
          </div>
        </div>
        <img
          src={profilePicture}
          alt="Hızır Kocaman Profile Picture"
          className="w-72 h-72 sm:w-56 sm:h-56 rounded-full object-cover object-top border-3 border-white order-1 sm:order-2 shadow-[-5px_5px_0px_0px_rgba(109,40,217)]"
        />
      </div>

      <Profiles />
    </section>
  );
};

export default Hero;
