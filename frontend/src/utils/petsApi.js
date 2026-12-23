const API_BASE = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'
    }/api/pets`;

function normalizePet(pet) {
    return {
        ...pet,
        id: pet.id || pet._id,
    };
}

export async function fetchPets() {
    const response = await fetch(API_BASE);

    if (!response.ok) {
        throw new Error('Failed to load pets. Please try again.');
    }

    const pets = await response.json();
    return pets.map(normalizePet);
}

export async function fetchPetById(id) {
    const response = await fetch(`${API_BASE}/${id}`);

    if (!response.ok) {
        if (response.status === 404) {
            throw new Error('Pet not found.');
        }

        throw new Error('Failed to load pet details. Please try again.');
    }

    const pet = await response.json();
    return normalizePet(pet);
}
