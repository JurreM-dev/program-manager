namespace QuantumLab {

    operation entangleRoll(): (Result, Result) {
        use a = Qubit();
        use b = Qubit();

        H(a);

        CNOT(a, b);

        let resultA = M(a);
        let resultB = M(b);

        Reset(a);
        Reset(b);

        return (resultA, resultB);
    }
    operation simpleQChoice() : Bool {
        use q = Qubit();

        H(q);

        let result = M(q);

        Reset(q);

        if (result == One) {
            return true;
        } else {
            return false;
        }
    }

    @EntryPoint()
    operation Main() : Unit {}
}