export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">About the Project</h3>
            <p className="text-gray-300">
              An analytical platform studying the impact of energy resource projects 
              on landslides, soil erosion, and desertification.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Data Sources</h3>
            <ul className="text-gray-300 space-y-2">
              <li>Ministry of Environment, Forest and Climate Change</li>
              <li>Central Electricity Authority</li>
              <li>Scientific Journals & Research Papers</li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <p className="text-gray-300">
              For research collaborations and data contributions, 
              please reach out through academic channels.
            </p>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-400">
          <p>&copy; 2024 Energy Resources & Land Degradation Research Platform</p>
        </div>
      </div>
    </footer>
  );
}