namespace QuantumLab {
    operation simpleQChoice() : Bool {
        use q = Qubit();

        H(q);

        let result = M(q);

        Reset(q);

        if(result == One) {
            return true;
        } else {
            return false;
        }
    }

    @EntryPoint()
    operation Main() : Unit {}
}